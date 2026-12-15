---
title: "v1.0.0: --minimal node cannot restart after ~80 min uptime: \"BSC startup recovery: missing saved finalized header\" - BSC FAQs"
---

### v1.0.0: --minimal node cannot restart after ~80 min uptime: "BSC startup recovery: missing saved finalized header"

### Scope and symptom
This report concerns a non-mining BSC mainnet RPC node running `reth-bsc` v1.0.0 with `--minimal`. After more than approximately 10,320 blocks (about 80 minutes in the reported environment), a restart failed with `BSC startup recovery: missing saved finalized header`.

### Reported cause
The saved `bsc_startup_finalized` checkpoint referred to a header outside the minimal node’s retained history. Startup recovery tried to authenticate that checkpoint after its header had been pruned and failed. This is a restart failure after the retention window, rather than an automatic shutdown after 80 minutes.

### Recovery guidance
The reporter’s temporary workaround in [issue #677](https://github.com/bnb-chain/reth-bsc/issues/677) was to stop the node, clear the `Metadata` table, and restore the previous `storage_v2` setting before restarting. Clearing that table also removes storage settings; do not clear it on a running node or restart without restoring the correct previous setting. Back up the database and configuration before a manual database operation, and consult the issue for the exact commands and the setting used in that environment.

The issue is closed, but the available issue record does not identify a released fix version. Do not assume every release after v1.0.0 contains the fix. Check the release notes for a confirmed fix before choosing an upgrade. The workaround does not establish a permanent fix and should not be generalized to validators or other configurations.

---

Applies to: reth-bsc v1.0.0
