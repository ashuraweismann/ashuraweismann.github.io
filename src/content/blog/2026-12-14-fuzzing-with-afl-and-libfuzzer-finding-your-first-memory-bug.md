---
title: "🔬 Fuzzing with AFL++ and libFuzzer: Finding Your First Memory Bug"
description: "A hands-on, intermediate guide to coverage-guided fuzzing with AFL++ and libFuzzer, including harnesses, sanitizers, corpus and dictionary setup, crash triage, deduplication, and defensive lessons."
pubDate: 2026-12-14
tags:
  - "fuzzing"
  - "AFL++"
  - "libFuzzer"
  - "sanitizers"
  - "vulnerability research"
  - "memory safety"
---

## Introduction

Fuzzing is an automated software testing technique that feeds malformed or unexpected inputs to a program and watches for crashes, hangs, and sanitizer reports. It is especially effective for memory-safety bugs in C and C++ code, where a single missing bounds check can become an out-of-bounds read, heap overflow, or use-after-free. Coverage-guided fuzzing improves on blind random testing by using program coverage as a feedback signal: inputs that reach new code paths are kept and mutated further.

AFL++ and libFuzzer are two widely used coverage-guided fuzzers. AFL++ is a community fork of AFL with a rich set of mutators, persistent-mode support, and tooling. libFuzzer is an in-process fuzzer that is part of the LLVM project. Both can be combined with sanitizers such as AddressSanitizer (ASan) and UndefinedBehaviorSanitizer (UBSan) to turn silent memory corruption into an immediate, diagnosable crash.

This article is a hands-on walkthrough for an intermediate reader. It assumes a Linux x86_64 environment, a Clang/LLVM toolchain, a recent AFL++ installation, and a target you are authorized to test. Command names, flags, and output paths can vary by distribution and version.

## Core Concepts

### Coverage-guided fuzzing

A fuzzer starts with a seed corpus: a set of inputs that the target can parse. It mutates those inputs, runs the target, and records which edges or basic blocks were executed. If a mutation reaches previously unseen coverage, it is added to the corpus. Over time, the fuzzer explores deeper states instead of wasting time on inputs that follow already-covered paths.

### Instrumentation

Instrumentation inserts probes into the compiled target so the fuzzer can observe coverage. AFL++ typically uses `afl-clang-fast` to add its instrumentation. libFuzzer uses SanitizerCoverage instrumentation, which is enabled by `-fsanitize=fuzzer`. A target built without instrumentation can still be fuzzed, but the fuzzer receives no useful feedback and is much less effective.

### Sanitizers

ASan detects memory errors such as heap-buffer-overflow, stack-buffer-overflow, use-after-free, and double-free. UBSan detects undefined behavior such as signed integer overflow, misaligned access, and invalid shifts. A common build uses `-fsanitize=address,undefined` and `-fno-omit-frame-pointer`. Sanitizers add runtime overhead and memory usage, but they make root-cause analysis much easier. They do not prove the absence of bugs.

### Harnesses

A harness is a small function that receives a byte buffer and a length, then calls the target code. For libFuzzer, the entry point is `LLVMFuzzerTestOneInput`. For AFL++, the target is usually a standalone binary that reads from stdin or uses AFL++ persistent-mode macros. A good harness is deterministic, avoids network access, limits allocations, and does not leak state between iterations.

### Corpus and dictionary

A seed corpus should contain small, valid-ish inputs that exercise different parser states. A dictionary supplies tokens such as keywords, magic values, and delimiters that the mutator can insert. Both are aids, not requirements. After fuzzing, minimize the corpus to reduce redundant inputs and make triage faster.

## Practical Walkthrough

### 1. A small target with a bug

The following C function is deliberately vulnerable. It reads a length byte, allocates a buffer of that size, copies the payload, and then reads one byte past the end of the allocation.

```c
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

volatile int sink;

int parse_message(const uint8_t *data, size_t size) {
    if (size < 2) return -1;

    uint8_t len = data[0];
    if (len > size - 1) return -1;

    char *buf = malloc(len);
    if (!buf) return -1;

    memcpy(buf, data + 1, len);
    sink = buf[len];   /* one byte past the allocation */
    free(buf);
    return 0;
}
```

The bounds check validates that the declared length fits inside the input, but it does not validate the later access. When `len` is greater than zero, `buf[len]` is one byte past the heap allocation. ASan should report a heap-buffer-overflow. This is a simple example; real targets usually have deeper state and more complex reachability.

### 2. libFuzzer harness

The harness only needs to pass the input to the target. The declaration avoids needing a separate header file.

```c
#include <stddef.h>
#include <stdint.h>

int parse_message(const uint8_t *data, size_t size);

int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
    parse_message(data, size);
    return 0;
}
```

### 3. Build and run libFuzzer

Compile the target and harness with libFuzzer, ASan, and UBSan:

```bash
clang -g -O1 -fsanitize=fuzzer,address,undefined -fno-omit-frame-pointer target.c fuzz_target.c -o fuzz_target
```

Create a small seed corpus. The first byte is the length, followed by payload bytes:

```bash
mkdir -p corpus
printf '\\x03ABC' > corpus/seed1
printf '\\x05hello' > corpus/seed2
```

A tiny dictionary can help the mutator discover meaningful tokens:

```text
"HEAD"
"ABC"
"hello"
```

Run libFuzzer with a bounded number of executions for a first test:

```bash
./fuzz_target corpus -dict=parser.dict -max_len=64 -runs=100000
```

`-max_len` limits input size, which is useful for parsers with fixed-size fields. `-runs` stops after a fixed number of executions; omit it for continuous fuzzing. When libFuzzer finds a crash, it writes an artifact such as `crash-<hash>` in the current directory and prints the sanitizer report.

### 4. AFL++ harness

AFL++ can use a simple stdin harness, but persistent mode is faster because it avoids restarting the process for every input. The following harness uses AFL++ macros:

```c
#include <stddef.h>
#include <stdint.h>

__AFL_FUZZ_INIT();

int parse_message(const uint8_t *data, size_t size);

int main(void) {
#ifdef __AFL_HAVE_MANUAL_CONTROL
    __AFL_INIT();
#endif
    unsigned char *buf = __AFL_FUZZ_TESTCASE_BUF;

    while (__AFL_LOOP(10000)) {
        int len = __AFL_FUZZ_TESTCASE_LEN;
        parse_message(buf, (size_t)len);
    }
    return 0;
}
```

These macros are provided by the AFL++ compiler wrapper. If you use a different build mode or an older AFL++ version, check the documentation for the matching persistent-mode pattern.

### 5. Build and run AFL++

Compile with ASan enabled through AFL++:

```bash
AFL_USE_ASAN=1 afl-clang-fast -g -O1 target.c afl_harness.c -o target_afl
```

Prepare an input directory and an output directory, then start the fuzzer:

```bash
mkdir -p in out
printf '\\x03ABC' > in/seed1
afl-fuzz -i in -o out -x parser.dict -m none -- ./target_afl
```

`-i` is the input corpus, `-o` is the output directory, `-x` loads the dictionary, and `-m none` disables AFL++'s memory limit. ASan can require a large virtual memory reservation, so `-m none` is often needed; use it only in an isolated, resource-controlled environment. Crashes are written under `out/default/crashes/` by default.

### 6. Triage and minimize

Reproduce an AFL++ crash by feeding the crashing input to the instrumented binary:

```bash
./target_afl < out/default/crashes/id:000000...
```

ASan should print a report with the access type, address, and stack trace. The top frames usually identify the faulty function. For libFuzzer, run the saved artifact directly:

```bash
./fuzz_target crash-...
```

Minimize a crashing input to make analysis easier. With AFL++:

```bash
afl-tmin -i out/default/crashes/id:000000... -o crash_min -- ./target_afl
```

With libFuzzer:

```bash
./fuzz_target -minimize_crash=1 crash-...
```

Minimization is not just cosmetic. A smaller input often makes the relationship between fields and the bug obvious, and it becomes a better regression test.

### 7. Deduplicate

Fuzzing can produce many inputs for the same root cause. AFL++ provides corpus minimization tools such as `afl-cmin`, and `afl-tmin` minimizes individual test cases. For crash deduplication, group crashes by the sanitizer stack trace. A quick manual check is to extract the first stack frame from each crash:

```bash
for f in out/default/crashes/id:*; do
  ASAN_OPTIONS=symbolize=1 ./target_afl < "$f" 2>&1 | grep -m1 '^    #0'
done | sort | uniq -c
```

This groups crashes by the first frame, which is a useful first pass. More robust deduplication uses several top frames, the crash type, and the faulting address, because different bugs can share a top frame after inlining. After deduplication, keep one representative input per root cause and minimize it.

## Security Implications

Fuzzing is dual-use. It is a normal engineering activity when performed on your own code or with explicit permission, but running it against third-party systems without authorization can violate law, contracts, or acceptable-use policies. A crash found by a fuzzer may be exploitable, especially in C and C++ code, but a crash alone is not proof of remote code execution. Treat crash inputs as untrusted data.

Run fuzzers in isolated containers or virtual machines with CPU, memory, and disk limits. Do not fuzz production services directly. Sanitizer builds can use significantly more memory than normal builds, and persistent-mode harnesses can retain state across iterations if written incorrectly. Avoid running fuzzers as root, and do not expose fuzzing endpoints to the network.

From a detection perspective, fuzzing is not a stealth technique. It tends to produce high CPU usage, many process restarts or long-running instrumented processes, crash dumps, and sanitizer output. Defenders may see these as testing activity, but the same signals can also come from legitimate CI jobs. The important security lesson is that fuzzing finds real bugs; whether that is helpful or harmful depends on authorization and disclosure.

## Defensive Considerations

Defenders should fuzz their own parsers, protocol handlers, file format readers, and other code that processes untrusted input. Practical steps include:

- Add sanitizer builds to CI and run short fuzzing jobs on every pull request.
- Use continuous fuzzing for long-running coverage, and keep a minimized corpus in the repository.
- Fix the root cause, not just the crashing input. Add the minimized input as a regression test.
- Prefer memory-safe languages for new code where practical, and use bounds-checked APIs in C and C++.
- Enable compiler hardening options that fit your platform, and apply least privilege to services that parse untrusted data.
- Monitor crash telemetry and sanitizer reports in pre-production environments, and treat repeated crashes as bugs rather than noise.

Fuzzing does not replace code review, threat modeling, or static analysis. It complements them by providing concrete, reproducible evidence of failures.

## Conclusion

Coverage-guided fuzzing with AFL++ and libFuzzer is a practical way to find memory bugs in C and C++ code. The essential pieces are an instrumented target, a small harness, a seed corpus and optional dictionary, sanitizers for diagnosis, and a triage process that minimizes and deduplicates crashes. Start with a simple target, confirm that the harness is deterministic, and verify that a known bug is found before scaling up. Use fuzzing only on authorized targets, isolate the execution environment, and feed the results back into development as regression tests and root-cause fixes.
