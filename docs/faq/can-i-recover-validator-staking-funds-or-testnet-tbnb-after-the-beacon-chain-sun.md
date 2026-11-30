---
title: "Can I recover validator staking funds or testnet tBNB after the Beacon Chain sunset (BEP-333)? - BSC FAQs"
---

### Can I recover validator staking funds or testnet tBNB after the Beacon Chain sunset (BEP-333)?

### Check what kind of balance you have

Recovery depends on the network, asset eligibility and whether the funds became a spendable balance before shutdown. Do not treat every former validator balance as the same kind of stake.

[BEP-333](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP333.md#524-final-sunset-fork) lists these permanently locked categories after the Final Sunset Fork:

- Staking funds for validators of **Beacon Chain itself** (approximately 110,000 BNB in the proposal).
- BEP2/BEP8 tokens that were not mirrored or bound to BSC.
- **BEP-153** staking rewards below 0.1 BNB or staked value below 0.01 BNB.

These limits do not mean that all former BSC delegations or all testnet balances are unrecoverable. BEP-333 describes automatic undelegation during the Second Sunset Fork, with BEP-153 delegations returned to BSC. Check where your funds were returned before attempting token recovery.

### Use the current recovery route for eligible balances

The hosted recovery service was discontinued on **1 July 2026**. Use the official [self-service tool](https://github.com/bnb-chain/token-recover-self-service-tools) and its current README for installation and recovery instructions. The [Phase 3 guide](https://docs.bnbchain.org/announce/token-recovery-sunset-phase3/) explains the flow:

1. Enter your Beacon Chain address and check which tokens are eligible.
2. Generate the recovery message and sign it with the Beacon Chain account that owns the balance.
3. Submit the signature for approval and a Merkle proof.
4. Build the payload and submit the recovery transaction with the specified BSC destination wallet.

An approval response or successful recovery transaction alone does not prove final receipt. Follow the current tool's processing and withdrawal instructions and verify the destination balance.

### Testnet and wallet-signing problems

The official tool **supports testnet configuration**. Set `NEXT_PUBLIC_APPROVAL_API=https://testnet-token-recover-api.bnbchain.org` in `.env.local`, restart the app, and use the matching Beacon Chain Testnet account and BSC Testnet wallet. Testnet support does not establish that a particular address or locked stake is eligible; check the tool's recoverable-token result and any error first.

If your wallet extension cannot sign for Beacon Chain, report the wallet/version, selected network, failing step and exact error through your existing support case. A wallet compatibility problem does not by itself establish that the balance is permanently lost. Never share your private key or seed phrase, and do not enter them into an unsolicited website or send them to support.

---

Applies to: BC Fusion / BEP-333
