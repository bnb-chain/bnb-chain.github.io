---
title: Migrating from BSC - New L1
---

# Migrating from BNB Smart Chain

Same gas asset, same Parlia consensus family, same staking and governance contracts at the same addresses. Contracts deploy unchanged and standard tooling connects unchanged. The differences are almost all above the EVM: fees, mempool, block cadence, and how state is committed. The few inside the EVM are listed under [Contracts](#contracts).

!!! note "Devnet stage"
    Use the hosted devnet endpoints in [Network Information](./network-info.md) to work through this porting checklist. The devnet is highly unstable and subject to breaking changes; public testnet and mainnet have not launched. The native [Cross-Chain Bridge](../developers/cross-chain-bridge.md) connects the devnet to BSC Testnet.

## You Pay for Your Declared Gas Limit

**New L1 charges the `gas_limit` you declare, not the gas the EVM actually spends.** If a call needs 70,000 gas and you submit `gas_limit = 500,000`, you pay for 500,000.

New L1 orders blocks before execution, so declared gas is the block space reserved at ordering time. The node tracks each account's in-flight fee/value exposure and caps cumulative declared gas and calldata. There is no fixed user reserve floor.

- Do not pad blindly. `estimate * 1.5`, ethers' default padding, and hardcoded `500000` waste money.
- `eth_estimateGas` still returns simulated EVM usage. Add only the margin your call path needs.
- Receipts report charged gas: user-transaction `gasUsed` normally equals the declared limit. Use traces for actual EVM consumption.
- Max per transaction: 16,777,216 gas (2²⁴, BEP-652).
- The same rule applies to [`0x76` AA transactions](../developers/transaction-types.md), including sponsors and session-key spend limits.

```ts
const estimated = await provider.estimateGas(tx);
tx.gasLimit = estimated + estimated / 10n; // example: 10% headroom
```

For one transaction, `gasUsed` should not exceed its declared limit. If it looks larger, you are probably reading `header.gasUsed`, `cumulativeGasUsed`, or an inner `0x76` call instead of the outer transaction. If execution needs more than the limit, it runs out of gas and fails.

## Carries Over Unchanged

| Area | Notes |
|---|---|
| Gas asset | BNB. |
| Staking & governance contracts | `ValidatorSet`, `SlashIndicator`, `SystemReward`, `StakeHub`, `StakeCredit`, `Governor`, `GovToken`, `Timelock` at their BSC addresses ([details](../governance/system-contracts.md)). |
| Consensus | Parlia + BLS fast finality, with `parlia_getSnapshot` / `parlia_getValidators` / `parlia_getJustifiedNumber`. |
| BSC-flavored RPC | `eth_getFinalizedHeader`, `eth_getFinalizedBlock`, `eth_getTransactionReceiptsByBlockNumber`, `eth_getTransactionsByBlockNumber`. |
| Millisecond timestamps | As on BSC: seconds in `header.timestamp`, milliseconds in the low 8 bytes of `mixHash`. Contracts read the milliseconds from the BEP-706 precompile at `0x70`. |

## Contracts

Bytecode runs as-is unless it passes a fixed gas amount to a repriced precompile. Fresh devnets run Ethereum's Osaka EVM rules from block 0. Check the target deployment with `eth_config`. These differences matter most when you deploy:

- **Contracts can be larger.** Deployed code may be up to 65,536 bytes and initcode up to 131,072 bytes, instead of Osaka's 24,576 and 49,152. A signed transaction is capped at 131,072 bytes, so a top-level create can't carry the full initcode limit. `CREATE` and `CREATE2` from a contract can.
- **Three precompiles cost more than on Ethereum.** They are ecAdd, ecPairing, and point evaluation, and BSC's `0x66` also costs more than on BSC. A contract that passes one of them a fixed gas amount can fail ([Gas Prices That Differ from Ethereum and BSC](#gas-prices-that-differ-from-ethereum-and-bsc)).
- **New L1 adds its own precompiles**, including a millisecond clock at `0x70`.

[System Contracts](../governance/system-contracts.md#precompiles) lists every precompile and what it does. The list below covers `block.prevrandao` and timestamps. Storage refunds are never paid ([Gas](../developers/foundry.md#gas)), and the EIP-4788 beacon-roots contract isn't deployed ([EVM Differences](../developers/foundry.md#evm-differences)).

What changes meaning is anything that reasons about time or block cadence.

- **`block.number` advances ~5×/second.** Every block-count constant (vesting, `blocksPerDay`, TWAP windows, auction durations) is off by ~3.75× versus BSC. Recompute them, or switch to timestamp math.
- **`block.timestamp` repeats across roughly five consecutive blocks.** `require(block.timestamp > lastUpdate)`, per-block rate limiting, and timestamp-as-unique-key all break. For sub-second time, `STATICCALL` the precompile at `0x70`. It returns the block's Unix time in milliseconds as one 32-byte big-endian word.
- **`block.prevrandao` is not randomness.** It returns the same value as `block.difficulty`: Parlia's `2` for an in-turn block, `1` for an out-of-turn one.
- **The fee payer may not be the sender.** One transaction can also carry up to 64 atomic calls (`0x76`).
- **EIP-7702 and EIP-4844 transactions are rejected.** For smart accounts, use the native [`0x76` envelope](../developers/transaction-types.md) and the `AccountKeychain` precompile instead.

### Gas Prices That Differ from Ethereum and BSC

Three Ethereum precompiles cost more on New L1:

| Operation | Address | Ethereum | New L1 |
|---|---|---|---|
| ecAdd (BN254 point addition) | `0x06` | 150 | 460 |
| ecPairing (BN254 pairing check) | `0x08` | 45,000 + 34,000 per pair | 59,000 + 45,000 per pair |
| KZG point evaluation | `0x0a` | 50,000 | 130,000 |

Every opcode and every other Ethereum precompile keeps its Osaka price, including `KECCAK256`, ecRecover (`0x01`), ecMul (`0x07`), MODEXP (`0x05`), and the BLS12-381 precompiles (`0x0b` to `0x11`).

New L1 also has three of BSC's own precompiles, and only `0x66` is priced differently. `0x68` costs the same as on BSC, and so does the BEP-706 timestamp precompile at `0x70` ([price](../governance/system-contracts.md#new-l1-precompiles)):

| Operation | Address | BSC | New L1 |
|---|---|---|---|
| BLS signature verification | `0x66` | 1,000 + 3,500 per public key | 120,000 + 6,200 per public key |
| Double-sign evidence verification | `0x68` | 10,000 + 16 per input byte | Same as BSC: 10,000 + 16 per input byte |

!!! warning "A fixed gas amount below New L1's price fails on every call"
    A contract that passes a fixed gas amount to `0x06`, `0x08`, or `0x0a`, or to `0x66` for a contract from BSC, gets a failed precompile call every time the amount is below New L1's price. For example, a two-pair ecPairing check funded with Ethereum's 113,000 gas fails, because it costs 149,000 on New L1. If the contract does not check the call's success flag, it does not revert and continues with a wrong result. No gas estimate fixes this, because the amount is in the bytecode. Upgrade or redeploy the contract so that it forwards its remaining gas, or so that it passes a larger amount that covers its largest input, because `0x08` is priced per pair and `0x66` per public key. Before launch, search the source and its dependencies, generated verifier contracts included, for fixed gas amounts passed to these addresses. Then run every path that reaches them on a New L1 node, with `eth_call`, `eth_estimateGas`, or a transaction sent to it, and check the results, not only whether the call reverts, because a test of one path, such as a deposit, can miss a failure on another, such as a withdrawal. A Foundry or anvil fork of a New L1 endpoint does not count, because it executes locally at Ethereum's prices and has no `0x66`, so it passes where the chain fails.

A contract that forwards its remaining gas keeps working only if the transaction, and every outer call, supplies enough gas for New L1's price. That includes the one sixty-fourth of the remaining gas that the EVM holds back on each call, and any gas the contract reserves itself. Such a contract should also check the precompile's success flag. Otherwise a call that runs short fails without reverting, and a gas estimate can settle on a limit at which it does. `eth_estimateGas` and `eth_call` against a New L1 node use New L1's prices. A local EVM such as Foundry's uses Ethereum's prices and underestimates these calls.

## Submitting Transactions

- **The base fee is pinned to zero (BEP-222), so the tip is the price:** `min(maxFeePerGas, maxPriorityFeePerGas)`. Tipping `0` pays nothing and is rejected. Fees route through the system address to `ValidatorSet`, with BEP-95 burning its share.
- **No global mempool.** The node accepts ordinary submissions locally and delivers them asynchronously to configured Gateways. Validator forwarding opens on incomplete coverage or prolonged non-inclusion. [Private submissions and bundles](../core-concepts/mev.md) require the Gateway. No `txpool_*`, and `eth_subscribe("newPendingTransactions")` shows only this node's admissions.
- **Replace-by-fee needs a 10% bump and is local only.** It displaces the incumbent just in the pools holding it.
- **Pooled transactions expire after 3 hours by default**, and that timeout is operator-configurable. A nonce more than 256 ahead is rejected at submission.
- **`eth_getTransactionCount(addr, "latest")` returns the ordered-tip nonce and does not look ahead.** Track nonces client-side when pipelining.

## Reading State and Receipts

This is where [async execution](../core-concepts/async-execution.md) shows up, and it is the biggest behavioral gap versus BSC.

- **`latest` means executed, not ordered.** State reads trail the head you see on a `newHeads` subscription. Expected, not a lagging node.
- **Receipt polling.** A pending execution or unknown hash returns `null` from `eth_getTransactionReceipt`. Retry state reads that return `-38004` after execution catches up. For `-38001`, check the block reference.
- **`eth_getProof` rejects with `-32004`.** State is committed with an LtHash accumulator, not an MPT ([State DB](../core-concepts/state-db.md)). Light clients, proof-based bridges, and similar need a different design; an accumulator-native proof scheme is planned.
- **Node readiness.** Check `eth_health` for liveness and `eth_syncing` for synchronization progress.

## Indexers and Explorers

- **System transactions are invisible in the block body.** Slashing, deposits, finality rewards, validator-set updates, and shielded drains are not in the transaction list and not counted in `header.gasUsed`. Read them via [`newl1_getSystemReceiptsByBlock`](../developers/api/rpc-api-list.md#newl1_getsystemreceiptsbyblock); they never appear in `eth_getBlockReceipts`.
- **Blocks carry `systemTransactionsRoot` and `commitments`.** `stateRoot`, `receiptsRoot`, `logsBloom`, and `gasUsed` are `null` while a block is ordered but unexecuted, and strict deserializers fail at the tip.
- **`newl1_subscribeNewHeads`** delivers head, justified, and finalized numbers and hashes in one frame per canonical advance.

Once you're ported, the [Quick Guide](../developers/quick-guide.md) covers what New L1 adds on top: pre-confirmation, Multi-Lane, native account abstraction, and the shielded pool.
