---
title: "BSC v1.8.2-hotfix"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

# BSC v1.8.2-hotfix

**Client:** BSC (geth) · **Version:** v1.8.2-hotfix · **Type:** Release · **Recommended upgrade**

- Mainnet activation: **2026-12-03 02:42 UTC**
- [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix)

v1.8.2-hotfix is a recommended update, especially for public P2P nodes. It builds on v1.8.2, the Jenner hard fork release, so nodes keep Jenner support. No hard fork is involved.

- **Who should upgrade:** BSC public P2P node operators.
- **How:** replace the binary and restart.

## What changed

- Fixes a BlobPool deadlock that could block transaction processing and stall block synchronization.
- History sync now picks a random eligible peer instead of always the peer with the highest advertised total difficulty.
- Removes a deprecated field from the chain-status script.

See the [release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix) for downloads and checksums.
