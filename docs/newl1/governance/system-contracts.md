---
title: System Contracts - New L1
---

# System Contracts

New L1 predeploys a set of system contracts at genesis, at fixed addresses, covering staking, governance, the native BSC bridge, and the chain's own novel features (Multi-Lane, the shielded pool, and account abstraction). Most of the staking/governance contracts reuse BNB Smart Chain's audited bytecode directly; the rest are new to New L1.

| Contract | Address | Responsibility |
|---|---|---|
| `ValidatorSet` | `0x0000000000000000000000000000000000001000` | The active validator roster that consensus reads each epoch. |
| `SlashIndicator` | `0x0000000000000000000000000000000000001001` | Records downtime/missed-block behavior and drives slashing. |
| `SystemReward` | `0x0000000000000000000000000000000000001002` | Holds and distributes block rewards. |
| `TokenHub` | `0x0000000000000000000000000000000000001004` | [Bridge](../core-concepts/cross-chain-bridge.md) custody: locks outgoing BNB and pays out incoming BNB. Users call `transferOut` here. |
| `GovHub` | `0x0000000000000000000000000000000000001007` | The single entry point governed contracts accept parameter changes from. |
| `CrossChainHub` | `0x0000000000000000000000000000000000002000` | [Bridge](../core-concepts/cross-chain-bridge.md) hub: verifies validator and guardian certificates and records the outcome of each transfer. Also holds the bridge pause and freeze and carries out bridge governance from the `Timelock`. |
| `StakeHub` | `0x0000000000000000000000000000000000002002` | Core staking hub: validator registration, delegation, and election bookkeeping. |
| `StakeCredit` | `0x0000000000000000000000000000000000002003` | Per-validator share-pool implementation (one proxy deployed per validator). |
| `Governor` | `0x0000000000000000000000000000000000002004` | Governance proposal lifecycle: propose, vote, determine success. |
| `GovToken` | `0x0000000000000000000000000000000000002005` | govBNB, the non-transferable voting-power token, minted 1:1 by `StakeHub`. |
| `Timelock` | `0x0000000000000000000000000000000000002006` | Enforces the mandatory delay between a passed vote and execution. |
| `LaneRegistry` | `0x0000000000000000000000000000000000003000` | [Multi-Lane](../core-concepts/multi-lane.md) quotas and address routing. |
| `TEERegistry` | `0x0000000000000000000000000000000000003001` | [MEV](../core-concepts/mev.md) builder, release, and Gateway key eligibility by epoch. |
| `AccountKeychain` (precompile) | `0x0000000000000000000000000000000000004000` | [Account abstraction](../core-concepts/account-abstraction.md) key registry for managing delegated keys and [registering a post-quantum root](../core-concepts/post-quantum-accounts.md#register-a-root). |
| `SignatureVerifier` (precompile) | `0x0000000000000000000000000000000000004001` | Verifies classical AA signatures (secp256k1 / P256 / WebAuthn). Nodes verify PQ transaction signatures separately during block import. |
| `PrivacyPool` | `0x0000000000000000000000000000000000005000` | [Privacy](../core-concepts/privacy.md) custody, note tree, program registry, and settlement. The pool calls the verifier registered for each program. |

## Notes

- `ValidatorSet`, `SlashIndicator`, `SystemReward`, `StakeHub`, `StakeCredit`, `GovToken`, `Governor`, and `Timelock` are the staking/governance stack carried over from BNB Smart Chain, kept at the same addresses so their embedded bytecode's internal cross-references remain valid. `Governor`/`Timelock` are recompiled with New L1's own governance-timing constants (voting period, proposal threshold, timelock delay), which are still devnet-only values and not finalized for a public network.
- `TokenHub` and `CrossChainHub` are the New L1 side of the native BSC bridge. They sit at the addresses BSC uses for its own `TokenHub` and `CrossChain` contracts, but run new bridge code. Both are initialized at genesis. Bridge governance runs through the token-weighted `Governor` flow: the `Timelock` calls `CrossChainHub` directly for New L1 bridge actions, and records approvals of BSC bridge actions that the validators and guardians then certify on BSC. New L1 has no separate bridge governance contract and no recovery council.
- The bridge contracts, `LaneRegistry`, `AccountKeychain`/`SignatureVerifier`, `TEERegistry`, and `PrivacyPool` are New L1–original, with no BNB Smart Chain equivalent.
- `AccountKeychain` and `SignatureVerifier` are enshrined precompiles (Rust logic compiled directly into the EVM's precompile map) rather than deployed bytecode, which is why they sit in their own reserved address band separate from the deployed system contracts above.

## Precompiles

A precompile has no bytecode. The EVM runs it directly when a call reaches its address. Every precompile address is warm, so a `STATICCALL` or a zero-value `CALL` pays the 100-gas warm access cost plus the precompile's own price. A `CALL` that moves value also pays the usual value-transfer gas. `eth_config` lists the precompiles a node runs under the names in the second column.

### New L1 Precompiles

| Address | `eth_config` name | What it does | Gas |
|---|---|---|---|
| `0x66` | `NEWL1_BLS_SIGNATURE_VERIFY` | BLS vote-key signature verification. `StakeHub` calls it when a validator registers a vote key. | [Gas Prices That Differ from Ethereum and BSC](../get-started/migrate-from-bsc.md#gas-prices-that-differ-from-ethereum-and-bsc) |
| `0x68` | `NEWL1_DOUBLE_SIGN_EVIDENCE_VERIFY` | Double-sign evidence verification. `SlashIndicator` calls it; applications have no use for it. | [Gas Prices That Differ from Ethereum and BSC](../get-started/migrate-from-bsc.md#gas-prices-that-differ-from-ethereum-and-bsc) |
| `0x69` | `NEWL1_KOALABEAR_HASH` | KoalaBear Poseidon2 hash used by the shielded pool. Takes at most 16,384 field elements of 4 bytes each. | 100, plus 1 per input byte including the 12-byte header, plus 1,000 per group of 8 elements, rounded up, with at least one group. For example, 9 elements (48 input bytes) cost 2,148. |
| `0x6a` | `NEWL1_PRIVACY_NATIVE_BRIDGE` | Used only by the shielded pool inside a native `0x77` transaction. Every other call reverts, so applications can't use it. | 3,000 |
| `0x70` | `NEWL1_BLOCK_TIMESTAMP_MS` | BEP-706 block timestamp. Ignores calldata and returns the block's Unix time in milliseconds as one 32-byte big-endian word. | 20 |
| `0x4000` | `NEWL1_ACCOUNT_KEYCHAIN` | `AccountKeychain`, the [account abstraction](../core-concepts/account-abstraction.md) key registry. | Priced per function, plus 2 per 32-byte word of input, rounded up |
| `0x4001` | `NEWL1_SIGNATURE_VERIFIER` | `SignatureVerifier`, which checks secp256k1, P256, WebAuthn, and keychain-wrapped signatures. | `recover` 3,500, `verify` 12,000, `verifyKeychain` and `verifyKeychainAdmin` 15,000, each plus 2 per 32-byte word of input, rounded up |

### Ethereum Precompiles

New L1 runs Ethereum's Osaka precompile set, including P256VERIFY at `0x100`. ecAdd (`0x06`), ecPairing (`0x08`), and point evaluation (`0x0a`) cost more than on Ethereum. [Gas Prices That Differ from Ethereum and BSC](../get-started/migrate-from-bsc.md#gas-prices-that-differ-from-ethereum-and-bsc) gives their prices.
