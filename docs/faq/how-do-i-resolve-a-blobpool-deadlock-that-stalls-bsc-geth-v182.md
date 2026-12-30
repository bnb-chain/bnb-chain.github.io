---
title: "How do I resolve a BlobPool deadlock that stalls BSC Geth v1.8.2? - BSC FAQs"
---

### How do I resolve a BlobPool deadlock that stalls BSC Geth v1.8.2?

### Current Mainnet validator requirement (checked December 30, 2026)
All BSC Mainnet validators must upgrade to BSC Geth v1.8.3 by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Before restarting Geth with MEV enabled, configure local registry admission or trusted-sentry delegated admission as described in the [official mainnet announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Nodes with MEV disabled require no additional MEV configuration. Do not use an older release mentioned in a historical case as the current Mainnet validator upgrade target.

### Problem
BSC Mainnet operators reported that Geth v1.8.2 nodes stopped importing blocks and that RPC calls touching the transaction pool could hang. The reported deadlock involves BlobPool transaction events being sent while the pool lock is held, together with the transaction announcement path waiting for metadata from that pool.

### Historical fix release
The official **v1.8.2-hotfix** release includes the BlobPool deadlock fix. It sends transaction events after releasing the pool lock in both Add and Reset. At that time, the release was recommended especially for public P2P node operators.

The historical upgrade used the appropriate binary from the [official v1.8.2-hotfix release](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix); for any upgrade verify its published SHA-256 checksum and use the current applicable release and service procedure. Confirm that block synchronization and the affected RPC calls resume; a completed upgrade alone is not evidence that a particular node has recovered.

### References
- [Official release notes and downloads](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix)
- [BlobPool fix PR #3915](https://github.com/bnb-chain/bsc/pull/3915)
- [Original report and maintainer guidance](https://github.com/bnb-chain/bsc/issues/3871)

---

Applies to: BSC Geth v1.8.2
