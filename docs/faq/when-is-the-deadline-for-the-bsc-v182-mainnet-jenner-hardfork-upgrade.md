---
title: "When is the deadline for the BSC v1.8.2 mainnet Jenner hardfork upgrade? - BSC FAQs"
---

### When is the deadline for the BSC v1.8.2 mainnet Jenner hardfork upgrade?

### Current Mainnet validator requirement (checked December 30, 2026)
All BSC Mainnet validators must upgrade to BSC Geth v1.8.3 by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Before restarting Geth with MEV enabled, configure local registry admission or trusted-sentry delegated admission as described in the [official mainnet announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Nodes with MEV disabled require no additional MEV configuration. Do not use an older release mentioned in a historical case as the current Mainnet validator upgrade target.

The BSC Mainnet Jenner hardfork was scheduled for **December 8, 2026, at 02:30:00 UTC** (Unix timestamp `1796697000`). That scheduled activation time has passed.

### Who must upgrade?
All BSC Mainnet node operators, MEV builders, and sentry operators were required to run a Jenner-compatible release before the scheduled activation. **v1.8.2** is the original BSC Geth Jenner compatibility release. **v1.8.2-hotfix** added the later BlobPool deadlock fix and was recommended at that time, especially for public P2P nodes; its release notes do not establish a separate mandatory hotfix minimum for every node.

If upgrading from v1.7.x or v1.8.0-alpha, review the v1.8.0-alpha and [v1.8.1 upgrade notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.1) for removed configuration fields, RPC changes, and MEV gRPC settings. These non-consensus changes can take effect before the hardfork. Other client implementations require their own compatible release. The historical [official hotfix instructions](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix) describe binary replacement; for any current upgrade verify the binary checksum and synchronization after restarting.

### Do applications need new RPC URLs?
Jenner does not itself prescribe new third-party RPC URLs. If you use a hosted RPC service, follow your provider's upgrade and endpoint notices; do not treat the hardfork as a guarantee that any particular provider URL will remain available. If you operate the underlying nodes, you must upgrade them.

### What RPC behavior can change?
The v1.8.1 notes document BEP-706 changes to `blockOverrides.prevRandao` for `eth_call`, `eth_estimateGas`, `debug_traceCall`, and `eth_simulateV1`. When supplied, the value must encode a millisecond remainder from 0 to 999 as a 32-byte hex value. This validation applies immediately after upgrading, even before Jenner activation. Applications using these overrides should test against an upgraded node.

The Payment Lane is a separate change under **BEP-703**: it reserves 5% of block gas by default for eligible payments, with the ratio and eligible contract list governed on-chain.

### Official references
- [BSC v1.8.2-hotfix release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix)
- [BSC v1.8.2 release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2)
- [BSC v1.8.1 upgrade notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.1)

---

Applies to: BSC Geth v1.8.2 / v1.8.2-hotfix
