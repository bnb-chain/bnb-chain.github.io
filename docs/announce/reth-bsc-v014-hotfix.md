---
title: "Reth-BSC v0.1.4-hotfix"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

> ⚠️ **Superseded** — this announcement has been replaced by [Reth-BSC v1.0.0](./reth-bsc-v100.md).

# Reth-BSC v0.1.4-hotfix

**Client:** BSC-Reth · **Version:** v0.1.4-hotfix · **Type:** Release · **Recommended upgrade**

- Mainnet activation: **2026-11-06 02:53 UTC**
- [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.4-hotfix)

v0.1.4-hotfix is a recommended update for all reth-bsc node operators on BSC mainnet and testnet, including validators, MEV builders, full nodes and sentry operators. It keeps the Jenner hard fork schedule of v0.1.4.

- **How:** install v0.1.4-hotfix and restart your node. No database migration or hard fork is required.

## What changed

- Includes the upstream Reth fix for an incorrect state-root calculation in the legacy path, which could compute a wrong root under specific trie conditions.

See the [release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.4-hotfix).
