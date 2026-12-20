---
title: "Kubernetes NetworkPolicy That Actually Works: Default-Deny, Egress Control, and CNI Enforcement Gaps"
description: "A practical guide to building a Kubernetes default-deny NetworkPolicy baseline, allowlisting ingress and egress safely, handling DNS egress correctly, and verifying enforcement across CNI implementations that may silently ignore policies."
pubDate: 2026-12-20
tags:
  - "kubernetes"
  - "networkpolicy"
  - "cni"
  - "container-networking"
  - "cloud-security"
---

## Introduction

Kubernetes NetworkPolicy is the native way to express which pods may talk to which other pods or external endpoints. It is often introduced as a default-deny mechanism, but that shorthand hides two important facts: NetworkPolicy is an allowlist API, not a firewall that denies by default, and the Kubernetes API server does not enforce it. Enforcement is delegated to the cluster's CNI plugin or another network implementation.

That gap matters. A YAML file can be accepted by the API server, appear in `kubectl get networkpolicy`, and still have no effect if the CNI does not implement the policy type, if the managed cluster has policy enforcement disabled, or if traffic uses a path the CNI does not police. The result is a security control that looks present in review but is absent in the data path.

This article explains the policy model, builds a default-deny baseline with DNS and application allowlists, and shows how to verify enforcement rather than assume it. The examples assume a Kubernetes cluster with a CNI that supports NetworkPolicy, a working cluster DNS service, and permission to create namespaces and pods. Always test in a lab before changing production.

## Core Concepts

### Allowlists and default behavior

A NetworkPolicy is a namespaced object. Its `spec.podSelector` chooses pods in the same namespace. The `policyTypes` field says whether the policy controls `Ingress`, `Egress`, or both. If no policy selects a pod for a direction, that direction is unrestricted. Once at least one policy selects the pod for a direction, only traffic allowed by the union of those policies is permitted. There is no explicit deny rule and no rule ordering; policies are additive.

This is why a default-deny baseline is a policy that selects every pod in a namespace with an empty selector and covers both directions. After that, each additional policy opens a specific path.

Always set `policyTypes` explicitly. The API defaults it based on which rule sections are present, and a policy can end up affecting a direction you did not intend. For example, an egress-only policy should declare `policyTypes: [Egress]`; otherwise defaulting can make the object affect ingress as well.

### Selector semantics

A peer in `from` or `to` can use `podSelector`, `namespaceSelector`, or `ipBlock`. An empty `podSelector: {}` selects all pods in the policy's namespace. An empty `namespaceSelector: {}` selects all namespaces. When `namespaceSelector` and `podSelector` appear in the same peer, they are ANDed: the source or destination must be in a matching namespace and have matching pod labels. Separate peers in the same list are ORed. `ipBlock` is for CIDR ranges and cannot be combined with pod or namespace selectors in the same peer. A namespace label such as `kubernetes.io/metadata.name: kube-system` is commonly used to select system namespaces; verify it exists with `kubectl get ns kube-system --show-labels`.

### The CNI is the enforcement point

The Kubernetes API only stores the policy. The data path is implemented by the CNI or an auxiliary policy agent. Flannel by itself does not implement NetworkPolicy; clusters that use it need an additional component such as Calico for enforcement. Calico, Cilium, Antrea, and other CNIs implement NetworkPolicy, but the supported feature set and default behavior differ. Managed Kubernetes services may require enabling a network policy option, and some modes support ingress but not full egress semantics.

Two common blind spots are host-network pods and node-originated traffic. A pod with `hostNetwork: true` uses the node's network namespace and generally is not covered by pod-level NetworkPolicy in the same way as ordinary pods. Kubelet health probes and other node-sourced traffic may also follow CNI-specific behavior. These are not reasons to abandon NetworkPolicy; they are reasons to verify what your CNI actually covers.

### DNS egress is the first pitfall

A default-deny egress policy blocks DNS as well as HTTP and database traffic. Pods usually resolve service names through the cluster DNS service in `kube-system`, commonly labeled `k8s-app=kube-dns`. You need an explicit egress rule for UDP and TCP port 53 to those DNS pods. TCP matters for large responses and fallback.

NetworkPolicy peers are evaluated in the pod network, while a Service is a virtual IP that is translated to backend pod IPs. Depending on the CNI, an egress policy may be evaluated before or after that translation, and NodeLocal DNSCache changes the destination to a node-local address. A DNS rule that works in one cluster may not work in another. Test name resolution after applying the policy and inspect the CNI documentation if the service IP is not matched as expected.

## Practical Walkthrough

Create a namespace and two pods. The client uses BusyBox so it has `wget` and `nslookup`; the server runs nginx on port 80.

```bash
kubectl create namespace policy-lab
kubectl -n policy-lab run server --image=nginx:1.27 --labels=app=server --port=80
kubectl -n policy-lab run client --image=busybox:1.36 --labels=app=client -- sleep 3600
kubectl -n policy-lab expose pod server --name=server --port=80
kubectl -n policy-lab wait --for=condition=Ready pod/server pod/client --timeout=120s
```

Before applying any policy, confirm that DNS and pod-to-pod HTTP work:

```bash
SERVER_IP=$(kubectl -n policy-lab get pod server -o jsonpath='{.status.podIP}')
kubectl -n policy-lab exec client -- nslookup server.policy-lab.svc.cluster.local
kubectl -n policy-lab exec client -- wget -qO- --timeout=3 http://$SERVER_IP
```

The first command captures the server pod IP; the second tests cluster DNS; the third tests direct pod-to-pod HTTP. If these fail before any policy exists, fix DNS or the CNI before continuing.

Now apply a namespace-wide default deny:

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: policy-lab
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
```

```bash
kubectl apply -f default-deny-all.yaml
```

After this policy is enforced, both DNS and HTTP from the client should fail. Blocked traffic often appears as a timeout rather than connection refused because packets are dropped. The client pod is also selected by the default-deny policy, so its egress is blocked in both directions of the test.

Next, allow DNS egress only. Adjust the DNS pod label and namespace label if your cluster uses different values.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns-egress
  namespace: policy-lab
spec:
  podSelector: {}
  policyTypes:
    - Egress
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
```

```bash
kubectl apply -f allow-dns-egress.yaml
```

DNS should now resolve, but HTTP should still fail because the client's egress to the server and the server's ingress from the client are both denied. NetworkPolicy directions are independent; in a default-deny namespace, you need allow rules on both ends.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-client-to-server-egress
  namespace: policy-lab
spec:
  podSelector:
    matchLabels:
      app: client
  policyTypes:
    - Egress
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: server
      ports:
        - protocol: TCP
          port: 80
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-client-to-server-ingress
  namespace: policy-lab
spec:
  podSelector:
    matchLabels:
      app: server
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: client
      ports:
        - protocol: TCP
          port: 80
```

```bash
kubectl apply -f allow-client-to-server.yaml
kubectl -n policy-lab exec client -- wget -qO- --timeout=3 http://$SERVER_IP
```

HTTP should now succeed. If you test through the Service rather than the pod IP, the CNI still has to translate the Service virtual IP to the server pod. Most implementations evaluate the egress peer against the destination pod after translation, but behavior can vary; the direct pod IP test isolates policy from that variable.

When something fails, inspect the objects and labels before changing rules:

```bash
kubectl -n policy-lab get networkpolicy
kubectl -n policy-lab describe networkpolicy allow-client-to-server-ingress
kubectl -n policy-lab get pods --show-labels
kubectl get pods -A | grep -E 'calico|cilium|antrea|flannel|aws-node'
```

The last command gives a hint about the network implementation, but it is not proof of policy support. Check the CNI version and documentation. If the cluster runs only Flannel without a policy component, the policies above will be stored but not enforced.

## Security Implications

NetworkPolicy is a lateral-movement control, not a complete security boundary. A compromised pod that can reach the Kubernetes API, cloud metadata endpoint, databases, or other namespaces has options. Default-deny ingress and egress reduces that blast radius by making reachability explicit, but only when the CNI enforces the policy and the policy is complete.

A failed or missing enforcement layer creates a dangerous false sense of security. Reviewers see default-deny objects; attackers see unrestricted pod-to-pod traffic. This is especially relevant in managed clusters where a network policy feature must be enabled, and in clusters where host-network pods or node-level workloads bypass pod policy. It also matters for egress: if a pod can reach the internet freely, a default-deny ingress policy does not stop data exfiltration. Similarly, allowing DNS to any destination or allowing broad egress to `0.0.0.0/0` can permit DNS tunneling or direct exfiltration.

NetworkPolicy is L3/L4. It does not inspect HTTP, JSON, or database queries. It cannot distinguish a legitimate API call from a malicious one on the same port. Service mesh mTLS or an application-layer proxy can add identity and inspection, but they do not make an unenforced NetworkPolicy effective. Pod and namespace labels are also security-sensitive: anyone who can relabel a pod or namespace or create policies can change reachability. RBAC and admission control are part of the control plane around NetworkPolicy.

## Defensive Considerations

Start by proving enforcement. Identify the CNI and confirm its NetworkPolicy support matrix and version. In a lab namespace, apply a default-deny policy and run both positive and negative tests: DNS should fail before the DNS allow; allowed HTTP should work; disallowed HTTP should fail. Repeat these tests in CI or a staging cluster so CNI upgrades and managed-service changes do not silently remove enforcement.

Build policy from a default-deny baseline. Set `policyTypes` explicitly for every policy. Select all pods in each application namespace for both directions, then add narrow allow rules. Use namespace labels for cross-namespace access and keep `namespaceSelector: {}` out of production rules unless you truly mean all namespaces. Remember that policies are additive: a broad policy from another team can open a path your policy intended to close.

For egress, allow only the DNS pods on port 53 and the specific service or external CIDRs the workload needs. If you allow a broad private range, exclude link-local and cloud metadata addresses. For example, a rule that allows a corporate CIDR can use `ipBlock` with `except` for `169.254.169.254/32`; a default-deny egress policy is stronger because it blocks metadata by default. If NodeLocal DNSCache is deployed, account for its node-local address in the DNS rule. Avoid public DNS resolvers unless the workload requires them.

Reduce bypass paths. Avoid `hostNetwork: true` and `hostPort` in application pods; enforce that with Pod Security Admission or an admission policy such as Kyverno or Gatekeeper. Node-level workloads and host-network pods need separate host firewall or cloud network controls. Restrict who can create or modify NetworkPolicy objects, change namespace labels, and patch pod labels. Store policies in Git, review changes, and enable Kubernetes audit logging for policy and label changes.

Finally, add observability. Many CNIs can export flow logs or show policy verdicts; Cilium Hubble, Calico flow logs, and Antrea features are examples, but availability depends on the deployment. Look for denied flows and unexpected allowed flows. NetworkPolicy itself has no logging, so without CNI telemetry you may not know whether a policy is doing anything until an incident.

## Conclusion

NetworkPolicy becomes useful when it is both correct and enforced. The correct part is a default-deny baseline in both directions, explicit `policyTypes`, narrow selectors, and an explicit DNS egress rule that matches the cluster's DNS implementation. The enforced part is a CNI that implements the required semantics and a test process that proves it.

Do not treat a policy object as proof of isolation. Verify the data path, test both allowed and denied traffic, account for DNS and service translation, and close bypasses such as host-network pods and node-level paths. With those habits, NetworkPolicy is a practical control against lateral movement and accidental exposure; without them, it is only a YAML file.
