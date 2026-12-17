---
title: Post-Quantum Cryptography on BSC - Phase 0
description: Learn what the Hooke upgrade adds to BNB Smart Chain and how smart accounts can use ML-DSA-65 and SLH-DSA-SHA2-128s.
---

# Phase 0 overview

Phase 0 lets smart contracts on BNB Smart Chain (BSC) verify post-quantum signatures. For example, a wallet can sign a payment with a post-quantum key and an ERC-4337 smart account can check that signature before sending BNB.

The [Hooke hard fork](../../announce/hooke-bsc.md) introduces two built-in verification functions, called **precompiles**, through [BEP-736](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-736.md). Each BSC execution client runs the check locally when a contract calls the corresponding address.

## Network availability

| Network | Hooke activation |
| --- | --- |
| BSC Testnet (Chapel) | Scheduled for 21 December 2026 at 06:30 UTC |
| BSC Mainnet | The exact activation time is pending. Check the [Hooke announcement](../../announce/hooke-bsc.md) before deploying. |

## Why two signature schemes?

A sufficiently powerful quantum computer could compromise the elliptic-curve signatures that secure many accounts today. Both post-quantum schemes below have NIST standards and available implementations. They rely on different security assumptions, so a weakness in one may leave the other unaffected.

| Signature scheme | Basis | Precompile | Gas per verification |
| --- | --- | --- | ---: |
| [ML-DSA-65](https://csrc.nist.gov/pubs/fips/204/final) | Module lattices | `0x71` | 9,000 |
| [SLH-DSA-SHA2-128s](https://csrc.nist.gov/pubs/fips/205/final) | Stateless hash-based signatures | `0x72` | 30,000 |

Native verification costs less gas than running the full algorithm in EVM bytecode. ML-DSA-65 has smaller signatures and a lower verification cost. SLH-DSA-SHA2-128s has a smaller public key. The gas figures cover only the verification call. A payment also incurs costs for transaction data and contract execution.

## What changes for an account?

The **wallet** creates the signature off-chain. The **smart account** decides which key and algorithm it accepts. The **precompile** checks whether a signature is valid for the supplied public key and message.

A smart account can require one scheme or implement a policy that requires both. The account must explicitly enforce that policy, including any recovery or upgrade paths. For example, an ECDSA key that can unilaterally replace the account owner would still control the account.

Existing externally owned accounts (EOAs) continue to use ECDSA. Hooke does not automatically protect existing balances, require users to move funds, or change validator signing keys.

## Get started

- **Wallet, account and bundler developers** can follow the [Phase 0 integration guide](integration.md) for the verification interface and ERC-4337 flow.
- **Developers who want to try a payment** can run the [PQC Wallet Demo](../pqc-wallet-demo.md) on a local test network.
- **Node operators and validators** should follow the [Hooke client upgrade instructions](../../announce/hooke-bsc.md#upgrade-bsc-node-before-hardfork).
