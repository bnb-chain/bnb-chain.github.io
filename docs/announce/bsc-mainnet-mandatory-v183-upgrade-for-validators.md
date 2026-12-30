---
title: "BSC Mainnet Mandatory v1.8.3 Upgrade for Validators"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

# BSC Mainnet Mandatory v1.8.3 Upgrade for Validators

**Client:** BSC (geth) · **Version:** v1.8.3 · **Type:** Release · **Mandatory upgrade for mainnet validators**

- Mainnet validator upgrade deadline: **3 Jan 2027**
- [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.3)

- Announcement publication date: **28 Dec 2026**
- BSC Geth v1.8.3 release date: **17 Dec 2026**

All BSC mainnet validators must upgrade to BSC Geth v1.8.3 by **January 3, 2027**. The Builder Key Registry takes effect upon this upgrade.

### Configuration Changes
Before restarting BSC Geth, one admission mode must be configured in the validator's `config.toml`. The node will fail to start if this is not set.

**Local admission:**
Set `ContractAddress` under `[Eth.Miner.Mev.BuilderRegistry]` to `0xeE66031cD2E7E2c22C7beA0C67f5C2504e6CDe4b`. In this mode, the validator syncs the builder key allowlist directly from the on-chain registry and independently verifies each builder’s key, whether or not MEV Sentry has already verified it. Confirm the initial allowlist sync after restart.

**Delegated admission:**
Set `DelegateAdmissionToSentry = true` under `[Eth.Miner.Mev]`. In this mode, the MEV Sentry checks builder keys before forwarding bids. Ensure only trusted sentries have access to the validator’s MEV JSON-RPC and gRPC endpoints.

### MEV Sentry Requirement
Upgrade MEV Sentry to v1.9.0 before upgrading BSC Geth to v1.8.3. No configuration changes are required for the MEV Sentry upgrade.

### Release Links
- BSC Geth v1.8.3: https://github.com/bnb-chain/bsc/releases/tag/v1.8.3
- MEV Sentry v1.9.0: https://github.com/bnb-chain/bsc-mev-sentry/releases/tag/v1.9.0
