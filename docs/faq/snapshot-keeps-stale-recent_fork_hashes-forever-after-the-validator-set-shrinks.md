---
title: "Snapshot keeps stale `recent_fork_hashes` forever after the validator set shrinks - BSC FAQs"
---

### Snapshot keeps stale `recent_fork_hashes` forever after the validator set shrinks

### Problem
On BSC testnet (Chapel), `parlia_getSnapshot` was reported to retain stale `recent_fork_hashes` in reth-bsc v1.0.1 (`287abd0`); the issue was also confirmed on the pre-fix `develop` branch. At block 150356984, the reported map contained 136 entries in reth-bsc versus 72 in go-bsc.

When the validator set changed, `Snapshot::apply` calculated the new fork-hash window before assigning the new validators, so it used the old validator count. A smaller validator set with an unchanged turn length could leave extra entries. The regular per-block cleanup removed only one exact key, so entries already left outside the current window could persist.

### Resolution
[reth-bsc PR #724](https://github.com/bnb-chain/reth-bsc/pull/724), merged into `develop` on 2026-12-29, fixes both parts:
- Assign the new validators before calculating the new window length.
- On every block, retain only entries inside the current window. Existing leftovers are removed on the next block applied to an affected snapshot; the fix does not require a separate snapshot migration.

The PR adds tests for validator-set and turn-length changes, and for snapshots with old leftovers. This establishes the merged code behavior; inclusion in an official release and behavior on a live upgraded node have not been verified here.

### Operator guidance
If you encounter this symptom, compare the snapshot block, validator count, turn length and fork-hash count with the expected window. Check whether your chosen build contains PR #724 before upgrading through your normal tested release procedure. A merge to `develop` alone does not establish that a published release includes the fix.

Sources: [issue #723](https://github.com/bnb-chain/reth-bsc/issues/723) and [PR #724](https://github.com/bnb-chain/reth-bsc/pull/724).

---

Applies to: Confirmed on reth-bsc v1.0.1 (287abd0), Chapel; pre-fix develop
