---
title: "How should I interpret the release status of BSC Geth v1.8.2-hotfix? - BSC FAQs"
---

### How should I interpret the release status of BSC Geth v1.8.2-hotfix?

### Answer
As checked on December 8, 2026, the official GitHub release for v1.8.2-hotfix is not marked as a pre-release. Its release notes recommend upgrading, especially for public P2P nodes, and describe replacing the binary and restarting.

The hotfix fixes a BlobPool deadlock that can stall transaction processing and block synchronization, improves history-sync peer selection, and removes a deprecated field from the chain-status script.

If you previously saw a pre-release label, check the current official release page. Do not assume that BSC uses this label merely to distinguish hotfixes from numbered releases; no such general policy was established in the source case. A release label alone is not a guarantee of production safety. Review the official instructions and compatibility requirements for your current version and network before upgrading.

### Reference
https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix

---

Applies to: BSC Geth v1.8.2-hotfix
