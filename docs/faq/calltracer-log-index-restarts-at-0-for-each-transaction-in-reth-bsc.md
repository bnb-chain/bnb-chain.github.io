---
title: "callTracer log index restarts at 0 for each transaction in reth-bsc - BSC FAQs"
---

### callTracer log index restarts at 0 for each transaction in reth-bsc

### Problem
In reth-bsc v0.1.4-hotfix, `callTracer` log `index` was reported to restart at `0` for each transaction, while bsc-geth v1.8.2 used a block-wide index matching receipt `logIndex`. Tools consuming traces from both clients must account for this difference.

The reported example is BSC block 138253457, transaction index 2: the first three receipt log indices were `0x18`, `0x19`, and `0x1a`, while the reth-bsc trace returned `0x0`, `0x1`, and `0x2`.

### Fix status and next steps
Upstream Reth merged [the block-level call-log indexing fix](https://github.com/paradigmxyz/reth/pull/28592). On December 16, 2026, a reth-bsc maintainer [confirmed the fix had been cherry-picked and would be available in the next release](https://github.com/bnb-chain/reth-bsc/issues/673#issuecomment-7757390271).

That confirmation does not identify a released reth-bsc version containing the fix. Check the [reth-bsc releases](https://github.com/bnb-chain/reth-bsc/releases) for an explicit inclusion before upgrading for this issue. After installing a version that includes it, repeat the trace and compare its log indices with the receipts for the same block and transactions. Do not assume that upgrading to the currently latest release alone resolves this discrepancy.

---

Applies to: reth-bsc
