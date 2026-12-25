---
title: "AI Model Supply Chain Security: Verifying Weights, Detecting Malicious Serialization, and Pinning Dependencies"
description: "A practical guide to securing machine learning artifacts: why pickle-based model formats are dangerous, how to inspect and convert them safely, how to verify integrity with hashes and signatures, and how to pin dependencies and enforce checks in CI."
pubDate: 2026-12-06
tags:
  - "ai-security"
  - "supply-chain-security"
  - "model-serialization"
  - "pickle"
  - "safetensors"
  - "dependency-pinning"
  - "ci-cd"
  - "mlsecops"
---

## Introduction

Almost no machine learning system is built from scratch. You pull a checkpoint from a public hub, install a framework, let the framework's installer resolve a few hundred transitive packages, and somewhere in a CI pipeline you call `torch.load()` or `load_model()` on a file that arrived over the network. Each of those steps is a trust decision, and most teams never make it explicitly.

What makes the ML supply chain unusual is that model artifacts are frequently *executable*. A pickle file is not a passive blob of numbers; it is a small program that the Python interpreter will run when you load it. That means a compromised or malicious checkpoint can achieve remote code execution on the machine that loads it — often a CI runner that holds cloud credentials, registry tokens, and SSH keys.

This article covers three practical pillars: choosing serialization formats that cannot execute code, verifying that the bytes you loaded are the bytes you intended to load, and pinning the software dependencies and model revisions your pipeline resolves. The examples assume a Python-centric stack (PyTorch, Hugging Face Hub, pip), but the reasoning generalizes to other ecosystems.

> **Assumption:** you are consuming artifacts from sources you do not fully control (public hubs, third-party vendors, open datasets). If you train and publish entirely in-house, the same controls still apply but the threat model shifts toward insider risk and build-system compromise.

## Core Concepts

### The shape of the model supply chain

A typical path looks like this: dataset → training job → artifact publication → distribution (hub, registry, object store) → consumption (download, conversion, load) → serving. Attacks can be inserted at any hop:

- **Malicious serialization** — the artifact executes code at load time.
- **Weight tampering** — the model behaves normally on tests but carries a backdoor or degraded behaviour on specific inputs.
- **Name confusion** — typosquatted package names, look-alike model repositories, or dependency confusion against private indexes.
- **Maintainer compromise** — a legitimate publisher account is hijacked and a new revision is pushed.
- **Remote code trust flags** — features like `trust_remote_code=True` pull Python modules straight out of a model repository and execute them.

### Pickle: a program wearing a data costume

Python's `pickle` format is a stack-based instruction set. Its opcodes can reference arbitrary callables. The `REDUCE` opcode, for instance, pops a callable and an argument tuple off the stack and calls the callable. The `__reduce__` method on a class controls exactly what gets emitted.

That is the entire mechanism behind the classic malicious-pickle demonstration:

```python
# Educational example: the canonical RCE pattern in pickle
import os

class Payload:
    def __reduce__(self):
        return (os.system, ('id',))
```

Unpickling this object runs `os.system('id')`. Nothing about the file extension or the `.bin` suffix warns you. PyTorch's `.pt` and `.bin` files are zip archives that contain pickled Python data, so `torch.load` on an untrusted checkpoint is an unpickle. The same applies to `joblib.load`, `pandas.read_pickle`, and `numpy.load` when `allow_pickle=True`.

Mitigations exist but are imperfect. PyTorch introduced a `weights_only=True` mode for `torch.load` that restricts the unpickler to a safe allowlist of types, and changed the default to `True` in version 2.6. Restricted unpickling is a meaningful hardening step, but it is not a formal sandbox, and bypasses have been reported against such restricted loaders over time. Check the default in your installed framework version rather than assuming it.

### Format choice is the strongest control

The single highest-leverage decision is which serialization format you accept. Formats differ enormously in expressiveness — and expressiveness is the attack surface.

- **safetensors** — an 8-byte little-endian header length, a JSON header describing dtype/shape/offsets for each tensor, followed by raw tensor bytes. No callables, no opcodes, no import machinery. Metadata parsing is the only attack surface and it is bounded.
- **GGUF** — a binary key/value metadata block plus tensor descriptors and raw data. No code execution by design, though loader parsing bugs remain a general risk for any binary format.
- **ONNX** — a protobuf-serialized computation graph. No Python execution, but custom operators and the runtime that implements them are still a trust boundary, as is any operator the target runtime resolves from a shared library.
- **NumPy `.npy`/`.npz`** — safe when loaded with `allow_pickle=False`.
- **Keras `.keras` / SavedModel** — Lambda layers embed Python source text that is executed on load, which is why Keras 3 defaults `load_model(..., safe_mode=True)` to refuse them.

In short: prefer formats whose specification contains no way to name a function.

### Integrity versus authenticity

These are often conflated. A **hash** (SHA-256 of the artifact) gives you integrity: the bytes match a digest you already trust. A **signature** (Sigstore/cosign, OpenSSF model-signing, in-toto attestations) gives you authenticity: who produced the digest, and ideally under what build conditions. HTTPS gives you neither beyond the transport hop — it only proves the server you talked to served something.

Hashing is only useful if the trusted digest comes from somewhere other than the same download. Pin a digest you obtained through a separate, reviewed channel.

### Revision pinning versus version pinning

On Hugging Face Hub and Git-based model repositories, branch names and tags are mutable references. `revision="main"` means "whatever is there when the job runs," which is not reproducible and not secure. Pin the full commit SHA instead.

## Practical Walkthrough

### Step 1: Inspect before you load

Never load an unknown artifact to "see what's in it." Use static inspection first. `pickletools` disassembles pickle bytecode without executing it:

```bash
python -m pickletools suspicious_model.pt
```

You will see a stream of opcodes. Look for `GLOBAL` and `STACK_GLOBAL` opcodes that reference modules like `os`, `posix`, `subprocess`, `builtins`, or `nt`. A checkpoint that needs `os` to reconstruct a tensor is lying to you.

The `fickling` tool from Trail of Bits and `picklescan` provide higher-level analysis and can flag dangerous callables:

```bash
fickling --check-safety suspicious_model.pt
```

`modelscan` (Protect AI) scans model files across several formats and frameworks. Note the caveat that applies to every static scanner: these are heuristics. Obfuscation — nested pickles, encoded payloads, payloads reachable only through a second-stage unpickle — can evade them. A clean scan is weak evidence, not a guarantee.

### Step 2: Convert in isolation, then ship the safe format

If you must consume a pickle-based artifact, do it once, in a disposable container with no network access, no mounted credentials, and a non-root user. Convert to safetensors and never touch the original again:

```python
# Run only inside an isolated, network-less container
import torch
from safetensors.torch import save_file

sd = torch.load('model.bin', map_location='cpu', weights_only=True)
sd = {k: v.contiguous() for k, v in sd.items()}
save_file(sd, 'model.safetensors', metadata={'source': 'converted'})
```

`safetensors` refuses to serialize shared-memory tensors, hence the `.contiguous()` call. After conversion, publish the `.safetensors` file and record its SHA-256.

### Step 3: Pin and verify the artifact

Download by commit SHA and verify the digest against a manifest you control:

```python
from huggingface_hub import hf_hub_download
import hashlib

path = hf_hub_download(
    repo_id='org/model-name',
    filename='model.safetensors',
    revision='<40-character-commit-sha>',
)

digest = hashlib.sha256(open(path, 'rb').read()).hexdigest()
assert digest == EXPECTED_SHA256, f'hash mismatch: {digest}'
```

Keep the expected digest in your repository under review, not in the same place the model is downloaded from.

### Step 4: Pin dependencies with hashes, not just versions

Version pinning (`torch==2.4.1`) fixes *which* release you get but not *what bytes* comprise it. If an index is compromised or a package is republished, the version string is unchanged. Hash pinning closes that gap:

```bash
# requirements.in holds human-edited, loose constraints
pip-compile --generate-hashes requirements.in -o requirements.txt
pip install --require-hashes -r requirements.txt
```

`--require-hashes` makes pip refuse any requirement that lacks a `--hash` line, and it forbids unpinned transitive dependencies. The resulting `requirements.txt` looks like:

```text
torch==2.4.1 \
    --hash=sha256:0123abcd... \
    --hash=sha256:4567efgh...
```

Also constrain which indexes pip may consult. Using `--extra-index-url` alongside the default index is the classic dependency-confusion setup: pip evaluates candidates from every configured index and selects the highest version that satisfies the constraint, regardless of which index it came from. If you use a private index, prefer a single `--index-url` and disable the public fallback, or use a proxy that mirrors and vets packages.

Run `pip-audit` or an equivalent advisory scanner against the resolved lockfile to catch known-vulnerable pins, and treat install-time code execution (`setup.py`, build backends) as part of your threat model — installation itself is code execution.

### Step 5: Enforce it in CI

A useful gate fails closed on any of: unknown artifact format, missing hash line, hash mismatch, or a scanner hit requiring review.

```yaml
- name: Verify model artifact
  run: |
    test "$(sha256sum model.safetensors | cut -d' ' -f1)" = "$EXPECTED_SHA256"
- name: Scan for unsafe serialization
  run: |
    modelscan -p ./artifacts --report-type json > scan.json
    python scripts/fail_on_findings.py scan.json
- name: Install pinned deps
  run: pip install --require-hashes --no-deps -r requirements.txt
```

Restrict CI egress where possible. A model loader that spawns a subprocess and phones home should fail because it cannot reach the network, not because someone noticed.

## Security Implications

**Execution happens before inference.** A malicious checkpoint does not need to be served or evaluated. The payload fires during deserialization, inside whatever context loads it — a developer laptop, a notebook, or a CI runner. In CI, that context typically includes cloud role credentials and push access to package or container registries, which turns a single bad download into a full pipeline compromise.

**Weight tampering is silent.** An attacker who modifies tensor values rather than file structure produces a model that passes accuracy tests and code review. Backdoors keyed on rare input patterns, systematically degraded performance on a subpopulation, or an embedded trigger phrase are all consistent with a file that loads cleanly and scans cleanly. Serialization scanning does not address this class at all; evaluation on held-out and adversarial datasets is the relevant control.

**Signature checks are easy to skip accidentally.** Converting a model, re-uploading it to an internal registry, or re-packaging it in a container severs the provenance chain unless you carry the attestation forward.

**Detection signals worth recording:** file size far outside the expected range for the stated architecture, tensor names that do not match the model card, unexpected non-tensor keys in a zip archive, LFS pointer files where a real artifact was expected, and any `GLOBAL` opcode referencing a module outside `torch`, `numpy`, or the collection types.

## Defensive Considerations

A layered approach, ordered roughly by leverage:

1. **Format allowlist.** Accept `.safetensors`, `.gguf`, `.onnx`, and `.npy` by default. Require explicit, reviewed exception for anything pickle-based. Validate by magic bytes, not extension.
2. **Load in a sandbox.** Disposable container, non-root, read-only filesystem, no network, no mounted secrets, and a seccomp profile. If the load must happen in a privileged environment, that is a design bug.
3. **Pin everything.** Full commit SHAs for model revisions, `--require-hashes` for dependencies, lockfiles for every toolchain, digest manifests stored under code review.
4. **Sign and verify.** Use Sigstore/cosign, the OpenSSF model-signing specification, or in-toto/SLSA attestations so that authenticity, not just integrity, is checkable at consumption time.
5. **Inventory.** Maintain an ML bill of materials (CycloneDX has an ML extension) mapping each deployed model to its source revision, digest, and signing identity.
6. **Control the source.** Mirror or proxy upstream hubs through an internal registry with an allowlist of organizations. Review new model sources the way you review new dependencies.
7. **Monitor at load time.** Alert on unexpected child processes, outbound connections, or file writes during deserialization. These are high-signal events; normal tensor loading does none of them.
8. **Do not treat popularity as trust.** Download counts, stars, and a polished model card are not security properties. A hijacked popular repository is a better attack than an obscure one.

## Conclusion

The ML supply chain inherits every weakness of the software supply chain and adds a new one: artifacts that are programs. The practical consequence is that "we just downloaded a model" is equivalent to "we just ran an untrusted installer."

Three habits cover most of the risk. First, choose formats that cannot execute code — safetensors over pickle, `allow_pickle=False`, `safe_mode=True` — and inspect unknown artifacts statically before anything loads them. Second, pin by digest at every layer: commit SHAs for model revisions, hash-locked dependency files, and manifests kept under review. Third, assume scanning is advisory. Static scanners catch known patterns and miss obfuscated ones, so pair them with isolation and least privilege rather than relying on a green checkmark.

There is no single control that makes a model artifact trustworthy. Trust comes from a chain: a known source, a pinned digest, a verifiable signature, a restricted runtime, and a pipeline that fails closed when any of those is missing.
