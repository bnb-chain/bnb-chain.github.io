---
title: "BSC Chapel Testnet Hooke Hard Fork (v1.8.3)"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

# BSC Chapel Testnet Hooke Hard Fork (v1.8.3)

**Client:** BSC (geth) · **Version:** v1.8.3 · **Type:** Hardfork · **Mandatory upgrade**

- Testnet activation: **2026-12-21 06:30 UTC** (<span data-si-countdown="2026-12-21T06:30:00+00:00" data-si-elapsed="activated"></span>)
- [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.3)

The BSC Chapel testnet will undergo the Hooke hard fork at **2026-12-21 06:30:00 UTC**. This is a mandatory upgrade for all Chapel testnet node operators, including validators, full/archive nodes, MEV builders, and sentry operators. Node operators must replace the BSC Geth binary with **v1.8.3** and restart their nodes before the activation time.

The Hooke hard fork introduces post-quantum cryptography (PQC) precompiles for verifying **ML-DSA-65** and **SLH-DSA-SHA2-128s** signatures on Chapel.

### MEV Configuration

For MEV-enabled nodes, registry-based admission takes effect upon upgrade. Nodes without an admission mode configured will fail to start.

#### Validators
Validators must choose between local verification or delegation:
- **Local:** Set `ContractAddress` under `[Eth.Miner.Mev.BuilderRegistry]`.
- **Delegated:** Set `DelegateAdmissionToSentry = true` under `[Eth.Miner.Mev]`.

#### MEV Sentries
Sentries must set the `ContractAddress` under `[Registry]`. The registry is enabled by default after the upgrade.

#### Builders
Builders must register bid-signing addresses before validators switch and can verify status using `isBuilder(address)`.

### Chapel Network Details
- **ContractAddress (Registry):** `0x3b251a69f290bc09c36efc85f3c5c4166cf8594a`
