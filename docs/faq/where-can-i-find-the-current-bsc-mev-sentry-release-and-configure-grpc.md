---
title: "Where can I find the current BSC MEV Sentry release and configure gRPC? - BSC FAQs"
---

### Where can I find the current BSC MEV Sentry release and configure gRPC?

### Current Mainnet validator requirement (checked December 30, 2026)
All BSC Mainnet validators must upgrade to BSC Geth v1.8.3 by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Before restarting Geth with MEV enabled, configure local registry admission or trusted-sentry delegated admission as described in the [official mainnet announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Nodes with MEV disabled require no additional MEV configuration. Do not use an older release mentioned in a historical case as the current Mainnet validator upgrade target.

Check the [BSC MEV Sentry releases](https://github.com/bnb-chain/bsc-mev-sentry/releases) for the current version and upgrade notes. v1.8.1 was the latest release as checked on November 23, 2026; it is historical context, not the current upgrade target. As checked December 30, 2026, the official v1.9.0 release adds on-chain BuilderKeyRegistry admission and uses the BSC Mainnet proxy by default. See https://github.com/bnb-chain/bsc-mev-sentry/releases/tag/v1.9.0 for network-specific registry settings.

Version 1.8.1 adds gRPC forwarding for BEP-675 `SendBidBlock` between the builder, MEV Sentry and validator. The existing JSON-RPC APIs remain supported. To enable gRPC, configure `GRPCListenAddr` for the sentry endpoint and `GRPCURL` for each target validator, as described in the [v1.8.1 release notes](https://github.com/bnb-chain/bsc-mev-sentry/releases/tag/v1.8.1).

Refer to the current [bsc-mev-info validator configuration](https://github.com/bnb-chain/bsc-mev-info) for public endpoint examples. Do not include a private host in public configuration. Test your configuration after updating it.

---

Applies to: BSC MEV Sentry
