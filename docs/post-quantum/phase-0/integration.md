---
title: Integrate Post-Quantum Signature Verification on BSC
description: Encode BEP-736 inputs, verify signatures in Solidity and integrate a BSC smart account with ERC-4337.
---

# Phase 0 integration

Use a [Hooke-compatible BSC client](../../announce/hooke-bsc.md) on a network where Hooke is active. Any smart contract can call the [Phase 0 precompiles](overview.md). In an ERC-4337 wallet, the smart account calls the verifier during `validateUserOp`. The existing EntryPoint contract can stay in place.

## Encode the input

Choose the algorithm from the account's stored configuration. Sign the exact 32-byte message using the **pure** form of the selected scheme with an empty context. Do not add an Ethereum signed-message prefix or hash the digest a second time.

Send the raw bytes in this order, without a function selector, ABI offsets or padding.

```text
publicKey || message || signature
```

| Algorithm | Address | Public key | Message | Signature | Total input |
| --- | --- | ---: | ---: | ---: | ---: |
| ML-DSA-65 | `0x71` | 1,952 B | 32 B | 3,309 B | 5,293 B |
| SLH-DSA-SHA2-128s | `0x72` | 32 B | 32 B | 7,856 B | 7,920 B |

Use `abi.encodePacked(publicKey, message, signature)` in Solidity. Each precompile expects the exact lengths above. Check individual field lengths before packing them.

## Verify a signature in Solidity

The verifier only checks the signature against the supplied key. Your contract must also check that the key belongs to the account. This example follows the [demo account](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/contract/PQAccount.sol), which stores the algorithm and the Keccak-256 hash of the owner's public key.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

library PQVerifier {
    enum Scheme { MLDSA65, SLHDSASHA2128s }

    function verify(
        Scheme scheme,
        bytes32 ownerKeyHash,
        bytes32 message,
        bytes calldata publicKey,
        bytes calldata signature
    ) internal view returns (bool) {
        bool ml = scheme == Scheme.MLDSA65;
        if (publicKey.length != (ml ? 1952 : 32)) return false;
        if (signature.length != (ml ? 3309 : 7856)) return false;
        if (keccak256(publicKey) != ownerKeyHash) return false;

        address verifier = ml ? address(0x71) : address(0x72);
        (bool ok, bytes memory result) = verifier.staticcall(
            abi.encodePacked(publicKey, message, signature)
        );
        return ok && result.length == 32 && abi.decode(result, (uint256)) == 1;
    }
}
```

Read `scheme` and `ownerKeyHash` from trusted account state. Never let the caller choose the authorized key or verifier. Bind the message to the intended operation, chain ID, account and nonce to prevent replay.

| Call outcome | How to handle it |
| --- | --- |
| Success with a 32-byte integer equal to `1` | The signature is valid for this key and message. Apply the account's remaining authorization rules. |
| Success with a 32-byte integer equal to `0` | Reject the signature. Invalid lengths, encodings and signatures return zero with sufficient gas. |
| Call failure, empty output or any other result | Reject the signature. Check the network, fork activation, input and gas budget. |

A call to an address without code can succeed with empty return data before activation. Always check the returned value, even when `staticcall` succeeds.

## Connect an ERC-4337 wallet

The [reference wallet](../pqc-wallet-demo.md) uses EntryPoint v0.8. The encoding of `UserOperation.signature` is a convention shared by this wallet and its account contract.

1. The **wallet** builds the UserOperation with the account address, nonce, call data and gas fields. It reads `getUserOpHash` from EntryPoint through the node's RPC. The demo signs a draft for gas estimation, then recomputes and signs the final hash after updating the gas fields.
2. The **signer** signs the 32 raw bytes of `userOpHash` off-chain. The wallet puts `publicKey || signature` in `UserOperation.signature`. Keep the private key with the signer.
3. The **bundler** simulates the operation and submits it in an outer transaction calling `EntryPoint.handleOps`. The bundler signs that transaction with its own key.
4. **EntryPoint** computes `userOpHash` and calls the account's `validateUserOp`. The account should accept this call only from its configured EntryPoint.
5. The **smart account** splits the signature field, checks the owner key and inserts `userOpHash` between the public key and signature for the precompile call. Once validation succeeds, EntryPoint can call the account to execute the payment.

**Return values differ.** The precompile returns `1` for a valid signature. The demo's `validateUserOp` returns `0` for successful validation and `1` for signature failure.

## Check bundler compatibility

Use a bundler that supports the same network and EntryPoint version as the wallet. If the bundler traces validation, its tracer must recognize `0x71` and `0x72` as BSC precompiles.

The [ERC-7562 size limit](https://eips.ethereum.org/EIPS/eip-7562#limitations) applies to the entire packed, ABI-encoded UserOperation. The demo's SLH-DSA signature field alone occupies 7,888 bytes. The full operation can exceed the 8,192-byte limit even when the precompile input is valid. Check admission limits before offering this scheme to users.

## Test the integration

Before funding an account, check the RPC endpoint with a read-only call. This example sends deliberately empty input to `0x71`. Use the URL of a local Hooke-enabled node or replace it with your test RPC URL.

```bash
curl -sS http://127.0.0.1:8545 \
  -H 'Content-Type: application/json' \
  --data '{"jsonrpc":"2.0","id":1,"method":"eth_call","params":[{"to":"0x0000000000000000000000000000000000000071","data":"0x"},"latest"]}'
```

With Hooke active, the invalid input should return a 32-byte zero word (`0x` followed by 64 zeros). Repeat with the address ending in `72`. An empty result (`0x`) is a reason to check the client and fork activation. This check alone cannot confirm that a valid signature will pass.

- Verify a valid signature for each configured scheme. Change a message byte, truncate the signature and append an extra byte in separate tests. Each modified input should fail.
- Sign with an unregistered key. The account must reject it even if the signature is valid for that key.
- Check that a different nonce, sender or chain ID invalidates the signed operation. Test both account creation and a subsequent transfer through the bundler.

See [BEP-736](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-736.md), the [Geth implementation](https://github.com/bnb-chain/bsc/pull/3927), the [Reth implementation](https://github.com/bnb-chain/reth-bsc/pull/687) and [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) for the underlying rules.
