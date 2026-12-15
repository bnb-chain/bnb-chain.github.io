---
title: Post-Quantum Accounts - New L1
---

# Post-Quantum Accounts

New L1 v0.1.3 supports post-quantum cryptography (PQC) for account signatures. If you have a secp256k1 account, you can register a second root key and use it to sign [account-abstraction transactions](./account-abstraction.md) (`0x76`). The account keeps its address, balance, and nonce. Each transaction needs only one account signature. The two roots can sign independently.

!!! warning "Stage 1 keeps both roots active"
    Anyone with the secp256k1 private key can still spend the account's funds. Registering a post-quantum (PQ) root protects control of the PQ keys, but it does not make the whole account quantum-safe. You cannot disable classical signing, create a PQ-only account, or rotate the PQ root in v0.1.3.

To try it with a development account, follow [Sign a Transaction with a Post-Quantum Key](../developers/examples.md#sign-a-transaction-with-a-post-quantum-key). For the separate use of post-quantum encryption to deliver shielded notes, see [Privacy](./privacy.md#post-quantum-design-and-its-limits).

## Choose a Signature Scheme

A wallet includes the public key in each PQ signature. The `AccountKeychain` precompile at `0x0000000000000000000000000000000000004000` stores a 32-byte commitment to that key. Nodes check the carried key against the commitment and verify the signature.

| Scheme | Type byte | Public key | Signature | Stored commitment |
|---|---|---|---|---|
| ML-DSA-44 (FIPS 204) | `0x05` | 1,312 bytes | 2,420 bytes | `keccak256(publicKey)` |
| SLH-DSA-SHA2-128s (FIPS 205) | `0x07` | 32 bytes | 7,856 bytes | The public key itself |

Both schemes use pure mode with an empty context. ML-DSA-44 has a larger public key, but its combined payload is smaller and its [gas surcharge](#gas) is lower. Type byte `0x06` is invalid.

## Register a Root

Call `AccountKeychain.upgradeToPostQuantum(algorithm, publicKey, validBefore, proof)` once from the account you want to upgrade.

- Sign the outer `0x76` transaction with the account's secp256k1 root. An admin or a passkey cannot upgrade the account.
- Make the upgrade the only call, send zero value, and pay the gas in BNB yourself. Omit inline key authorization, the fee payer, and the token fee.
- Set `validBefore` to a future Unix timestamp in seconds or `0` for no deadline.
- Use the new PQ key to sign the upgrade intent as proof of possession. The CLI builds this proof for you.

For wallet implementations, concatenate the raw bytes in the order below. Encode the quoted strings as ASCII, the account as 20 bytes, the algorithm as one byte, and the chain ID, transaction nonce, and deadline as big-endian 64-bit integers.

```text
intent = keccak256("NEWL1_PQ_UPGRADE_V1" || chainId || account || nonce
                   || algorithm || keccak256(publicKey) || validBefore)
proof  = PQSign("aa-pq-v1" || algorithm || intent)
```

### When the Key Becomes Usable

A successful receipt tells you the registration executed. Nodes can include transactions signed by the new key only after a later block commits that result. For both roots and delegates, a conservative way to check readiness is to [wait for execution finality](../faq/integration.md#when-should-an-integration-treat-a-transaction-as-settled) on the registration transaction.

## Delegate Access

A PQ root or an active PQ admin can call `AccountKeychain.authorizePqKey`. The [expiry, scope, and spending limits](./account-abstraction.md#scope-limit-expiry) work the same way as for classical keys.

```text
authorizePqKey(algorithm, publicKey, expiry, isAdmin, scoped, allowedCalls,
               limited, limit, period)
```

The precompile returns the last 20 bytes of `keccak256(algorithm || publicKey)` as the delegate's `keyId`. Use a separate transaction for the delegate's first call.

| Signer | Can authorize | Can revoke with `revokeKey` |
|---|---|---|
| Classical root or admin | Classical delegates | Classical delegates |
| PQ root or admin | PQ delegates | Classical and PQ delegates |
| Access key | None | None |

The first PQ registration at a derived ID replaces any classical record at that ID, even a revoked one. Once registered, a PQ ID cannot be reused. Revoking a PQ delegate leaves its commitment in storage, so check the key's active status before using it.

### Read Key State

Use `eth_call` against `AccountKeychain` at the desired block.

| Call | Result |
|---|---|
| `getPostQuantumRoot(account)` | Mode (`0` classical, `1` dual-stack), algorithm, upgrade block number, and root commitment |
| `getPqKeyCommitment(account, keyId)` | Delegate algorithm and commitment, both zero if the ID has no PQ registration |
| `isActiveKey(account, keyId)` | Whether the delegate is active |

For permissions and spend limits, use [`newl1_getKey`](../developers/api/rpc-api-list.md#newl1_getkey).

## Sign a Transaction

Build the [usual AA body](../developers/transaction-types.md#0x76-account-abstraction). Both PQ roots and PQ delegates sign the same 41-byte message, bound to the account address and algorithm. Use the account signing hash for `signingHash`.

```text
message   = "aa-pq-v1" || algorithm || keccak256(0x04 || signingHash || account)
signature = PQSign(message)
root      = 0x04 || account || algorithm || publicKey || signature
delegate  = 0x04 || account || algorithm || keyId || publicKey || signature
```

Use the `root` or `delegate` encoding as the signature field of the `0x76` envelope. Omit the ID entirely for a root. A delegate must include its nonzero 20-byte ID. Submit the encoded transaction through `eth_sendRawTransaction` and check the receipt.

## Gas

The signing surcharge includes the key check, signature verification, and the carried key and signature bytes. A root and a delegate pay the same surcharge for a given algorithm.

| Scheme | Surcharge per PQ-signed transaction | One-time upgrade call |
|---|---:|---:|
| ML-DSA-44 | 800,088 | 782,000 |
| SLH-DSA-SHA2-128s | 2,440,308 | 2,356,000 |

The upgrade uses a classical outer signature and pays for proof verification in the call. Do not add the PQ signing surcharge to it. Both columns exclude transaction intrinsic gas and calldata. A PQ-signed `authorizePqKey` call costs another 45,000 gas before optional scope and spending-limit storage.

!!! warning "Upgrade gas estimation in v0.1.3"
    Use the default gas limit for `newl1-cli pq upgrade` (1,237,000 for ML-DSA-44 or 2,811,000 for SLH-DSA-SHA2-128s). The upgrade proof binds to the transaction nonce, but `newl1_estimateGas` simulates the upgrade with nonce `0`. If the actual nonce is nonzero, simulation can reject a valid proof. Keep the actual nonce when signing the upgrade.

For transactions signed by a registered PQ root or delegate, use [`newl1_estimateGas`](../developers/api/rpc-api-list.md#newl1_estimategas). New L1 [charges the declared gas limit](../get-started/migrate-from-bsc.md#you-pay-for-your-declared-gas-limit), including any unused margin.
