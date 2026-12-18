---
title: Quick Guide - New L1
---

# Developer Quick Guide

If you build on any EVM chain, you can build on New L1. Solidity, the toolchain (Foundry, Hardhat, Remix), and the SDKs (ethers.js, viem, web3.py) all work unmodified against a node's standard JSON-RPC endpoint.

!!! note "Devnet stage"
    Hosted devnet endpoints are available. The network is highly unstable and subject to breaking changes; public testnet and mainnet have not launched. Network parameters on these pages reflect the current devnet client and may change before a public launch.

## Getting Started

Connect using the devnet HTTP or WebSocket endpoint listed in [Network Information](../get-started/network-info.md). The [Endpoint](./api/endpoint.md#transports) page has a request example. Read the differences below and work through [Migrating from BSC](../get-started/migrate-from-bsc.md) if you're bringing an existing app, since most of what it lists is decided in your submission path rather than in your contracts.

## What's Different from a Typical EVM Chain

Five things account for nearly every surprise.

| What | Why it matters | Details |
|---|---|---|
| You pay for your declared gas limit | Unused gas is never refunded, so SDK gas padding is money spent, and receipts report `gasUsed` equal to the limit. | [Migrating from BSC](../get-started/migrate-from-bsc.md#you-pay-for-your-declared-gas-limit) |
| `latest` means executed, not ordered | Ordering and execution are decoupled; state reads resolve to the executed tip, and an explicit block number that hasn't executed yet returns `-38004` rather than stale data. | [Async Execution](../core-concepts/async-execution.md) |
| No global mempool | Node RPC admits ordinary transactions locally and delivers them asynchronously to configured Gateways, with validator forwarding as fallback. Pending-transaction subscriptions and replacements are local to the nodes holding the transaction. | [Endpoint](./api/endpoint.md) |
| No `eth_getProof` | State is committed with an LtHash accumulator, not a Merkle-Patricia trie, so there is no trie proof to serve. Anything proof-based needs a different design. | [Async Execution](../core-concepts/async-execution.md) |
| 200 ms blocks | `block.number` advances about five times a second, and `block.timestamp` (still whole seconds) repeats across consecutive blocks. Block-count and timestamp math both need review. | [Migrating from BSC](../get-started/migrate-from-bsc.md#contracts) |

Coming from BSC specifically? [Migrating from BSC](../get-started/migrate-from-bsc.md) is the full checklist, including what carries over unchanged: the gas asset, the Parlia staking and governance contracts at their original addresses, and the `parlia_*` RPC methods.

## What You Get That You Don't Have Elsewhere

None of these are required to run a standard EVM app. They are additive, and they are the reason to build here.

| Capability | What it gives you |
|---|---|
| [Transaction pre-confirmation](../core-concepts/tx-preconfirmation.md) | An optional signed Gateway stream shows the candidate order before a validator seals the block. |
| [MEV and the TEE Gateway](../core-concepts/mev.md) | Private submission, bundle simulation, and delegated block ordering. |
| [Native account abstraction](../core-concepts/account-abstraction.md) | The `0x76` transaction envelope: atomic call batches, session and admin keys, passkey (WebAuthn/P256) signing, and gas sponsorship, with no bundler and no EntryPoint contract. |
| [Post-quantum accounts](../core-concepts/post-quantum-accounts.md) | Register a second root on a secp256k1 account and sign `0x76` transactions with either root. [Try the CLI example](./examples.md#sign-a-transaction-with-a-post-quantum-key). |
| [Multi-Lane](../core-concepts/multi-lane.md) | Governance-configured reserved gas quota per traffic class, so latency-sensitive flows aren't crowded out by unrelated load. |
| [Shielded pool](../core-concepts/privacy.md) | Shield native BNB or admitted BEP-20 tokens, transfer notes privately, or access an approved EVM contract through AtomicCall. Native privacy envelopes support ordinary node RPC and private Gateway delivery. |
| [BLS fast finality](../core-concepts/consensus.md) | Fast finality for transaction ordering. The execution result becomes final only after a later block records it and that block also finalizes. |

## Reference

- **[Examples](./examples.md)** collects runnable demos: watch a pre-confirmation land, find the current leader, drive load, run the end-to-end scenario suite.
- **[Transaction Types](./transaction-types.md)** documents the two native EIP-2718 types (`0x76` account abstraction, `0x77` shielded), their fields, how to sign them, and what trips people up.
- **[Endpoint](./api/endpoint.md)** covers endpoints, transports, and how the API surface maps onto Geth's.
- **[RPC API List](./api/rpc-api-list.md)** lists node methods that go beyond or differ from Geth, with parameters and `curl` examples.
- **[Gateway API List](./api/gateway-api-list.md)** covers direct submission, bundles and signed SubBlocks.
- **[Network Information](../get-started/network-info.md)** holds the network identifiers, protocol parameters, and endpoints.
- **[System Contracts](../governance/system-contracts.md)** lists every system contract and precompile address, including the BSC carry-overs and the New L1–original ones.
- **[Governance](../governance/overview.md)** walks the propose → vote → queue → execute lifecycle that controls protocol parameters.
- **[FAQ](../faq/index.md)**

## Tooling

Standard EVM tooling connects with no chain-specific client:

- Contracts and testing: [Foundry](https://book.getfoundry.sh/), [Hardhat](https://hardhat.org), [Remix](https://remix.ethereum.org)
- SDKs: [ethers.js](https://docs.ethers.org), [viem](https://viem.sh), [web3.py](https://web3py.readthedocs.io)

Two caveats when you wire them up: set a real `maxPriorityFeePerGas` (the base fee is pinned to zero, so the tip is the entire price), and don't pad gas limits (you pay for what you declare). Foundry users should also read [Using Foundry](./foundry.md). Inspect devnet blocks and transactions with [newL1Trace](https://3c88a668d99f13eb2b89.com/). Hosted indexers and faucets are not available at this stage.
