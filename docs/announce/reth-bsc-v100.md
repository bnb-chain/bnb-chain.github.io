---
title: "Reth-BSC v1.0.0"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

# Reth-BSC v1.0.0

**Client:** BSC-Reth · **Version:** v1.0.0 · **Type:** Release

- Mainnet activation: **2026-12-09 09:21 UTC**
- [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v1.0.0)

Reth-BSC v1.0.0 adds full support for BSC validator nodes and moves the execution client from Reth 2.2.0 to Reth 2.8.0. It improves how validators build and propagate blocks, strengthens Parlia voting and finality handling, and updates MEV builder admission. No hard fork is involved.

## Before upgrading a validator

- **Local builder admission:** mining validators check builders against the on-chain builder registry by default. Set `--mev.builder-registry.contract-address` for your network and register builder keys before upgrading; a missing or zero address prevents startup in this mode. Full nodes with mining disabled do not need it.
- **Delegated builder admission:** validators that rely on a trusted MEV sentry must set `--mev.delegate-admission-to-sentry` explicitly. Remove the obsolete `--mev.builder-registry.enabled` flag or `BSC_BUILDER_REGISTRY_ENABLED` variable if present.

See the [release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v1.0.0) for the full list of changes.
