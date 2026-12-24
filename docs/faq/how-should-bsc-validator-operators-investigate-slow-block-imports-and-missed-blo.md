---
title: "How should BSC validator operators investigate slow block imports and missed blocks? - BSC FAQs"
---

### How should BSC validator operators investigate slow block imports and missed blocks?

### Problem and observed case
A running BSC validator can still import blocks too slowly and miss its consensus duties. In a December 2026 support case, the operator reported missed blocks and slashing events. Engineering found individual block imports taking more than four seconds; one log entry showed `elapsed=7.929s` and `mgasps=6.552`. These measurements describe that case, not a universal threshold or proof of a single root cause.

### Investigation
1. Inspect `Imported new chain segment` log entries around the missed-block or slashing event. Compare import duration and execution throughput (`mgasps`) with normal operation. Engineering noted that import time excludes the time spent waiting for blocks to arrive over P2P.
2. Check `chain_account_reads` and `chain_storage_reads` for spikes in state-read latency. Benchmark disk performance and compare the node with the [current validator hardware requirements](https://docs.bnbchain.org/bnb-smart-chain/validator/run-val/). The operator in this case was already using local NVMe on bare metal; storage type alone did not establish the cause.
3. Review the node's `--cache` allocation against available memory. Engineering recommended increasing cache for this case; no single cache value was established as a universal fix.
4. Investigate peer timeouts and network connectivity separately. Peer timeouts were observed in this case, but they did not explain away the measured block import time.

### Migration and verification
If measurements show that the existing environment cannot keep up, evaluate a better-performing server and connectivity. Moving to another region alone may not help when disk latency is the bottleneck.

After migration, the operator reported no major stalls so far and expected better stability. This was an initial observation, not confirmation that slashing had permanently stopped. Continue checking block import times, execution throughput, state-read latency, missed blocks and subsequent slashing events after any change.

---

Applies to: BSC Validator Nodes
