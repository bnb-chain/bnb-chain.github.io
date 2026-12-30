---
title: "Suspicious WBNB Contract upgradeToAndCall Transaction Analysis - BSC FAQs"
---

### Suspicious WBNB Contract upgradeToAndCall Transaction Analysis

### Scope and observed behavior
The support review of transaction `0xa270a0e7a84c0eb509e8140a7cae80c8310f64b6f749d6030183b6aa399f7a16` found that the `upgradeToAndCall` calldata did not upgrade WBNB or change its code, admin permissions, or funds. WBNB on BSC is not an upgradeable proxy and has no upgrade/admin function. In this zero-value call, the calldata reached its payable fallback and emitted `Deposit(sender, 0)`; an unrecognized selector does not necessarily make a WBNB transaction revert.

### How to assess similar reports
Check the exact chain, destination contract, transaction value, receipt, logs, and verified contract code. This conclusion applies to the reviewed WBNB call and is not a safety guarantee for another contract or transaction. A genuinely upgradeable contract with insufficient access control needs a separate authorization review.

The reviewed calldata resembled a suspicious takeover probe. Continue monitoring suspicious activity; the reviewed call itself required no WBNB contract upgrade or recovery action.

### Transaction
https://bscscan.com/tx/0xa270a0e7a84c0eb509e8140a7cae80c8310f64b6f749d6030183b6aa399f7a16

---

Applies to: The reviewed zero-value WBNB transaction on BSC Mainnet
