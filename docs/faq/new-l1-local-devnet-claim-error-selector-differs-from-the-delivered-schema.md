---
title: "New L1 local devnet: claim error selector differs from the delivered schema - BSC FAQs"
---

### New L1 local devnet: claim error selector differs from the delivered schema

### Scope
This report concerns an isolated New L1 devnet build, not BSC Mainnet.

### Reported behavior
When a recipient contract rejected native BNB, both `claimFee(address)` and `claim(address,address)` returned `AssetOperationFailed()` while the schema delivered for that test expected `PayoutFailed()`.

### Latest confirmed status
The maintainer agreed that `PayoutFailed()` was more appropriate and reported an update on December 3, 2026. The source conversation does not include a successful retest against the updated build, so this does not establish that all current devnet versions are affected or that the fix has been verified.

### Verification
Retest the same rejecting-recipient scenario using the updated node, contract, and matching schema. Compare the decoded error selector with that schema. If it still differs, provide the exact versions, finalized block, and reproduction steps to the development team. Changing the recipient to accept BNB would change the test condition and would not verify the error-selector fix.

---

Applies to: New L1 devnet
