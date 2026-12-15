---
title: "opBNB v0.5.6"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

# opBNB v0.5.6

**Client:** opBNB · **Version:** op-node v0.5.6 / op-geth v0.5.11 · **Type:** Release

- Mainnet activation: **2026-08-26 08:08 UTC**
- [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.6)

op-node v0.5.6 and op-geth v0.5.11 are optional updates for opBNB mainnet and testnet. RPC and verifier node operators benefit the most. No hard fork is involved, so nodes can upgrade at their convenience by replacing the binaries.

## What changed

- **op-node v0.5.6:** fixes a P2P alt-sync stall that could leave the unsafe head stuck for several minutes after a restart with a large unsafe head gap; builds with Go 1.25 and updates security dependencies.
- **op-geth v0.5.11:** makes path-based state recovery after an unclean shutdown reliable and keeps withdrawal proofs collected during recovery; updates the Go toolchain and security dependencies.

See the [op-node release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.6) and [op-geth release notes](https://github.com/bnb-chain/op-geth/releases/tag/v0.5.11).
