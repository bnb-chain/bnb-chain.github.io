---
title: "How do I resolve a BlobPool deadlock that stalls BSC Geth v1.8.2? - BSC FAQs"
---

### How do I resolve a BlobPool deadlock that stalls BSC Geth v1.8.2?

### Problem
BSC Mainnet operators reported that Geth v1.8.2 nodes stopped importing blocks and that RPC calls touching the transaction pool could hang. The reported deadlock involves BlobPool transaction events being sent while the pool lock is held, together with the transaction announcement path waiting for metadata from that pool.

### Resolution
The official **v1.8.2-hotfix** release includes the BlobPool deadlock fix. It sends transaction events after releasing the pool lock in both Add and Reset. The release is recommended especially for public P2P node operators.

Download the appropriate binary from the [official v1.8.2-hotfix release](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix), verify its published SHA-256 checksum, replace the binary, and restart the node. Confirm that block synchronization and the affected RPC calls resume; a completed upgrade alone is not evidence that a particular node has recovered.

### References
- [Official release notes and downloads](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix)
- [BlobPool fix PR #3915](https://github.com/bnb-chain/bsc/pull/3915)
- [Original report and maintainer guidance](https://github.com/bnb-chain/bsc/issues/3871)

---

Applies to: BSC Geth v1.8.2
