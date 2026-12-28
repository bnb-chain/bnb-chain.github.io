---
title: "Reth-BSC live sync stalls after unexpected withdrawals root - BSC FAQs"
---

### Reth-BSC live sync stalls after unexpected withdrawals root

### Symptoms
BSC mainnet users reported that Reth-BSC v1.0.0/v1.0.1 rejected a canonical block with `unexpected withdrawals root`, then rejected descendants with `links to previously rejected block` and advanced very slowly. In the reported incidents, restarting cleared the state and restored sync; this is a case-observed mitigation, not a guaranteed fix for all sync stalls.

### Cause and fix scope
A peer may omit an empty withdrawals list while the header commits to the empty withdrawals root. The ETH catch-up path did not normalize and validate that body before engine import. [PR #721](https://github.com/bnb-chain/reth-bsc/pull/721), merged December 28, 2026, shares body validation with head downloads and fills in the omitted empty list. The incident log does not identify which path delivered the first failing copy, so the exact live incident path remains unproven. The engine invalid-header cache behavior is unchanged by this PR.

### Action
Save the running version/commit, first failing block hash, error sequence and logs before restarting if practical. Verify whether your build contains merge commit 88efc35b5bfa857b9eb1972a36d0e1a3f4d0cc26. A released version containing the fix has not been verified here. If the stall recurs, report the evidence in [issue #716](https://github.com/bnb-chain/reth-bsc/issues/716); do not assume an arbitrary latest release fixes it.

---

Applies to: Reported on BSC mainnet with Reth-BSC v1.0.0 and v1.0.1
