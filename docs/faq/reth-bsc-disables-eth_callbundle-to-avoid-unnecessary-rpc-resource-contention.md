---
title: "Reth-BSC disables eth_callBundle to avoid unnecessary RPC resource contention - BSC FAQs"
---

### Reth-BSC disables eth_callBundle to avoid unnecessary RPC resource contention

### Background
The residual issue in [issue #713](https://github.com/bnb-chain/reth-bsc/issues/713) concerned eth_callBundle resource contention despite existing blocking-IO permits, timeouts and cumulative gas checks. It was not the earlier unbounded-thread issue.

### Resolution
[PR #714](https://github.com/bnb-chain/reth-bsc/pull/714) merged into develop on December 24, 2026. It removes eth_callBundle from BSC's configured HTTP, WebSocket and IPC transports. It does not add a per-bundle transaction-count limit. Calls to that method on patched BSC nodes return JSON-RPC -32601 Method not found. BSC's MEV bidding methods are unchanged.

### Operator action
Check that the deployed build contains merge commit 3df60573f5103622cd29aa3d733483583c609763 and that callers do not depend on eth_callBundle. A released version containing the change has not been verified here; do not infer inclusion from the word latest alone.

---

Applies to: BSC builds containing PR #714
