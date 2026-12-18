---
title: General FAQ - New L1
---

# General FAQ

Start here for chain positioning, network status, assets, and basic guarantees. For onboarding and technical implementation, see the [Integration FAQ](./integration.md).

### Is New L1 EVM-compatible?

Yes, at the execution layer. Existing Solidity bytecode uses compatible EVM semantics, but integrations must account for differences in fees, transaction timing, and RPC support. See the [migration checklist](./integration.md#what-differences-should-we-test-when-migrating-contracts-and-tooling).

### How is it different from BNB Smart Chain?

New L1 uses the same Parlia PoSA and BLS fast-finality consensus family, with a faster block interval, decoupled ordering and execution, and features including [native account abstraction](../core-concepts/account-abstraction.md), [transaction pre-confirmation](../core-concepts/tx-preconfirmation.md), [Multi-Lane](../core-concepts/multi-lane.md), and an optional [shielded pool](../core-concepts/privacy.md).

It complements BSC, which remains the broad-base network. There is no general requirement for existing BSC applications to migrate. See [Overview](../overview.md).

### Is New L1 live on mainnet?

Not yet. New L1 currently runs as a multi-validator devnet that is unstable and subject to breaking changes. Public testnet and mainnet have not launched. The partner-facing planning targets dated 2 November 2026 are Q1 2027 for public testnet and H2 2027 for mainnet, subject to testing and release readiness; these are not committed launch dates.

Use [Network Information](../get-started/network-info.md) for current network details and the [Integration FAQ](./integration.md#how-do-we-get-endpoints-chain-details-test-tokens-and-integration-support) for onboarding.

### What asset is used for gas and staking?

BNB is the native asset; there is no separate native economic token. The devnet bridge connects New L1 to BSC Testnet. Use testnet BNB (tBNB) only: the bridge contracts are unaudited and the devnet may be reset. Public testnet and mainnet have not launched. See [Role of BNB](../overview.md#role-of-bnb) and the [Integration FAQ](./integration.md#how-do-i-move-bnb-between-bsc-and-new-l1) for bridge instructions.

### Can users transact without holding BNB?

Native fee sponsorship lets another account pay the network fee. A sponsor may separately offer token repayment where supported, while network gas remains denominated in BNB. This does not make stablecoins a native gas asset. See [Fee Sponsorship](../core-concepts/account-abstraction.md#fee-sponsorship) for supported transactions and conditions.

### Does adding a post-quantum key make my account quantum-safe?

No. In v0.1.3, the original secp256k1 key can still spend funds. It cannot replace the registered post-quantum root or revoke its delegates. See [Post-Quantum Accounts](../core-concepts/post-quantum-accounts.md) for signing and [Privacy](../core-concepts/privacy.md#post-quantum-design-and-its-limits) for shielded note encryption.

### Is private order flow the same as private on-chain transactions?

A [TEE Gateway](../core-concepts/mev.md) protects unpublished flow when clients submit directly over authenticated TLS. Once streamed, those transactions are public. The [shielded pool](../core-concepts/privacy.md#security-assumptions) uses proofs to protect note ownership on chain. Deposits, public payouts, and network fees remain observable.

### Can I treat a pre-confirmed transaction as final?

No. A signed Gateway SubBlock is provisional and does not establish execution success. For irreversible actions, wait for a successful, execution-finalized result; see [integration settlement checks](./integration.md#when-should-an-integration-treat-a-transaction-as-settled).

### Which assets can I shield, and how are private payments verified?

The pool supports native BNB and admitted BEP-20 tokens. A wallet scans for encrypted notes and proves it can spend them without revealing which deposits funded the payment. During the chain’s post-quantum migration, the aggregator wraps the STARK proof in Groth16 for verification on chain. After migration, the plan is direct on-chain zk-STARK verification. See the [shielded payment flow](../core-concepts/privacy.md#wallet-prover-and-aggregator-flow) and [security assumptions](../core-concepts/privacy.md#security-assumptions).

### Is the shielded pool safe to use with real funds today?

Use development assets only. The Brevis development package verifies proof samples. Acceptance for spending freshly deposited notes, complete wallet recovery, and final EXIT gas calibration is still pending. See [Privacy](../core-concepts/privacy.md).

## Integration topics

- [Account-abstraction tooling](./integration.md#do-i-need-to-use-erc-4337-tooling-bundlers-paymasters-for-account-abstraction)
- [Why `eth_getProof` is unavailable](./integration.md#why-doesnt-eth_getproof-work)
- [Requesting reserved lane capacity](./integration.md#who-approves-a-lane-and-how-do-we-request-reserved-capacity)
