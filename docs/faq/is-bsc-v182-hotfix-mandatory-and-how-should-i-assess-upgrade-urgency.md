---
title: "Is BSC v1.8.2-hotfix mandatory, and how should I assess upgrade urgency? - BSC FAQs"
---

### Is BSC v1.8.2-hotfix mandatory, and how should I assess upgrade urgency?

### Answer
The v1.8.2-hotfix release is recommended, especially for public P2P nodes. It fixes a BlobPool deadlock that can block transaction processing and stall synchronization.

First identify the node role, current client version, symptoms, and whether the node exposes RPC or P2P services to the public internet. Do not assume that a validator or a non-public node can safely defer an upgrade. In the source support case, the engineer asked whether the affected node was an RPC node and said publicly exposed nodes could upgrade; no blanket delay exemption for validators was confirmed.

Keep the hotfix recommendation separate from the mandatory BSC Mainnet Jenner compatibility upgrade in v1.8.2. Its scheduled activation was December 8, 2026 at 02:30 UTC. The release notes do not make v1.8.2-hotfix a separate mandatory minimum for every node.

A gRPC configuration issue is not by itself evidence of the BlobPool deadlock. Provide the exact error, relevant configuration with secrets removed, client version, and when the failure occurs so support can diagnose it.

### References
https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix
https://github.com/bnb-chain/bsc/releases/tag/v1.8.2

---

Applies to: BSC Geth v1.8.2 / v1.8.2-hotfix
