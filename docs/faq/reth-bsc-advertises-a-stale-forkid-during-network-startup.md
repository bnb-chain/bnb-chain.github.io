---
title: "Reth-BSC advertises a stale ForkId during network startup - BSC FAQs"
---

### Reth-BSC advertises a stale ForkId during network startup

### Problem
A reported Reth-BSC v1.0.1/develop startup issue advertised a stale ForkId in the initial Status handshake, fork filter and discovery ENRs even when other status fields used the canonical database tip.

### Cause and scope
Network initialization overwrote the canonical startup head with a hardcoded chain-spec head. BscChainSpec::latest_fork_id() also computed from that stale head. Capture startup handshake/discovery logs to establish the operational impact; a stale startup ID alone does not establish a failed handshake.

### Resolution
[PR #718](https://github.com/bnb-chain/reth-bsc/pull/718) merged into develop on December 28, 2026. It preserves the canonical startup head and delegates latest_fork_id() to the underlying chain specification. Verify that the build you deploy contains merge commit 926e9134249bf07d3ef41243a4a464e32c691978; a released version containing it has not been verified here. Capture startup handshake/discovery logs and the running commit when investigating persistent mismatches.

Source: [issue #717](https://github.com/bnb-chain/reth-bsc/issues/717).

---

Applies to: Reported on Reth-BSC v1.0.1 and develop before PR #718
