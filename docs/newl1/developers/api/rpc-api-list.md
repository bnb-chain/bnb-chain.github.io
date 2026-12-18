---
title: RPC API List - New L1
---

# RPC API List

Use the [node endpoints](endpoint.md#node-rpc) for these requests. Examples use `RPC` for the node HTTPS URL. The [Gateway API List](gateway-api-list.md) covers direct submissions, bundles and signed SubBlocks.

This reference covers New L1 extensions and differences from [Geth JSON-RPC](https://geth.ethereum.org/docs/interacting-with-geth/rpc).

## Transactions and receipts

| Method | Node behavior |
|---|---|
| `eth_sendRawTransaction(raw)` | Returns the transaction hash after local admission. The node delivers the transaction asynchronously and can forward it to validators. |
| `eth_sendRawTransactionSync(raw, timeoutMs?)` | Submits through the same path and waits up to 30 seconds for a receipt. A shorter timeout is allowed. On timeout or a `parked` or `not_pending` error, check the receipt before resubmitting. |
| `eth_getTransactionByHash(hash)` | A populated `blockHash` and `blockNumber` indicate ordering. A local pool entry can also appear with null block fields. |
| `eth_getTransactionReceipt(hash)` | Returns `null` for an unknown hash or while execution is pending, including after ordering. Poll again, then check `status` and the canonical block hash. |
| `eth_getLogs(filter)` | Up to 1,000 blocks, 10,000 logs and 8 MiB of results per request. On `-32005`, narrow the range or filter. |

## Block Tags and the Two Tips

Because ordering and execution are decoupled, the node tracks two heights:

- **Ordered tip.** The freshest block accepted by consensus.
- **Executed tip.** The highest block whose post-state and receipts are materialized. It trails the ordered tip by the proposer-chosen delay.

There are no custom tag strings on the wire, only the five standard Ethereum tags plus an explicit number:

| Tag | Resolves to |
|---|---|
| `latest` / `pending` | The executed tip. `pending` is an alias for `latest`; there is no mempool-simulated pending state. |
| `safe` / `finalized` | The height of the nearest published execution commitment at or before the justified / finalized block. Always at or below the executed tip. |
| `earliest` | Block 0. |
| explicit number | That block, subject to the gating below. |

State-dependent reads (`eth_call`, `eth_getBalance`, `eth_getCode`, `eth_getStorageAt`, `eth_estimateGas`, `eth_getBlockReceipts`, `eth_getTransactionCount`, `newl1_getKey`) also accept an EIP-1898 `{"blockHash": "0x…"}` object in place of the tag, the same shape BSC and geth accept. For `eth_getLogs`, set `blockHash` in the filter instead of specifying a range.

Two error codes distinguish the failure modes an explicit number can hit:

- `-38004`: the block is ordered but not yet executed. Retry once execution catches up.
- `-38001`: the block number is beyond the ordered head, or an EIP-1898 block hash doesn't resolve to a canonical block. No such block exists, so retrying is pointless.

Block header lookups (`eth_getBlockByNumber` / `eth_getBlockByHash`) are not execution-gated: an ordered-but-unexecuted block is readable by its explicit number, and its four execution-derived fields (`stateRoot`, `receiptsRoot`, `logsBloom`, `gasUsed`) are `null` until a later block publishes the matching commitment.

!!! note "Nonce reads at the ordered tip"
    `eth_getTransactionCount` with `latest` or `pending` includes ordered transactions awaiting execution. Track locally submitted nonces until ordering to avoid reusing a nonce.

```bash
## executed tip
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'

## newest published commitment under the finalized block
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":["finalized"],"id":1}'
```

## Divergences from Geth

| Behavior | Difference |
|---|---|
| `eth_getProof` | Always rejects with `-32004`. State is committed with a cumulative hash accumulator (LtHash), not a Merkle-Patricia trie, so there is no trie inclusion proof to serve ([State DB](../../core-concepts/state-db.md)). An accumulator-native scheme is planned. |
| Gas accounting | A transaction pays its declared gas limit, not gas used. `gasUsed` in a receipt therefore equals the transaction's `gas` field, and `header.gasUsed` is the sum of declared limits. `eth_estimateGas` and `eth_call` simulate with this model disabled, so an estimate still measures true usage. Per-transaction gas limit is capped at 16,777,216 (BEP-652 / EIP-7825). See [Migrating from BSC](../../get-started/migrate-from-bsc.md#you-pay-for-your-declared-gas-limit). |
| Fees | The base fee is consensus-pinned to zero (BEP-222), so the effective gas price is `min(maxFeePerGas, maxPriorityFeePerGas)`. A transaction that tips zero pays nothing and is rejected by the pool's minimum-price gate (1 wei default, matching geth's `PriceLimit`). |
| Mempool | Node RPC admits ordinary transactions to its local pool and delivers them asynchronously to configured Gateways. Validator forwarding can open while delivery continues. There is no `txpool_*` namespace. `eth_subscribe("newPendingTransactions")` reports only the node's own local-pool admissions. |
| Replace-by-fee | Works, but only locally: a same-nonce resubmission must beat the incumbent's effective tip by 10%, and displaces it only in the pools that hold it. A transaction forwarded from another node never displaces one received directly from a client. |
| Transaction expiry | A pooled transaction not included within the pool TTL (3 h default, scanned every 20 s) is evicted, and a nonce more than 256 ahead of the account's current nonce is rejected at submission. Both time values are operator-configurable. |
| Transaction types | EIP-4844 (blob) and EIP-7702 (set-code) transactions are rejected by the pool's type gate. Two native types are added; see [Transaction Types](../transaction-types.md). |
| `eth_syncing` | Returns `false` when caught up or a [sync progress object](#eth_syncing) while catching up. |
| Uncle methods | Compatibility stubs: counts are always `0x0`, bodies always `null`. |
| Block bodies | `eth_getBlockBy*` includes `systemTransactionsRoot` and `commitments`. Standard deserializers ignore them. |

<a id="pre-confirmation-api"></a>

## Validator schedule and canonical heads

On the [Gateway WebSocket adapter](gateway-api-list.md#newl1_subscribe), `newl1_subscribe` with `["subblocks"]` returns signed ordering updates. The node RPC serves validator schedules and canonical head notifications. See [Transaction Pre-confirmation](../../core-concepts/tx-preconfirmation.md).

### newl1_getValidatorSchedule

Returns the current validator set and leader schedule, including advertised validator endpoints.

**Parameters**

None.

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_getValidatorSchedule","params":[],"id":1}'
```

```jsonc
{
  "head_block": "0x6675b",
  "epoch_length": "0x8ca",        // configured blocks per epoch (hex quantity)
  "turn_length": "0x10",
  "validators": [
    { "address": "0x…", "tx_rpc_endpoint": "" }
  ],
  "current_leader_index": "0x0",
  "next_rotation_block": "0x66760"
}
```

`tx_rpc_endpoint` is the peer's VDN-advertised endpoint, and is an empty string for a validator that hasn't completed a VDN handshake with this node. Clients only need to re-fetch the full schedule at epoch boundaries; within an epoch the current leader follows from the head block number and `turn_length`.

### newl1_subscribeNewHeads

WebSocket only. One notification per canonical-chain advance, carrying the ordered tip and both consensus pointers together. Notification method is `newl1_newHeads`; unsubscribe with `newl1_unsubscribeNewHeads`.

**Parameters**

None.

```jsonc
{
  "hash": "0x…",
  "number": "0x961",
  "justifiedHash": "0x…",
  "justifiedNumber": "0x95f",
  "finalizedHash": "0x…",
  "finalizedNumber": "0x95e"
}
```

Use `eth_subscribe` with `"newHeads"` for executed blocks or `"newPendingTransactions"` for this node’s local admissions.

## Account Abstraction API

### newl1_estimateGas

Pass an unsigned AA declaration and an optional block tag. Supply the account, signature type, calls and fee caps, plus the delegated key or sponsor details when applicable. The response encodes `gasLimit` as a hex quantity. [Convert it to decimal](../examples.md#send-one-wei) before passing it to `newl1-cli` with `--gas-limit`. For native V1 use the [privacy request](#privacy-api). Standard transactions use `eth_estimateGas`. A signed raw envelope returns `-32602`.

For a [post-quantum signature](../../core-concepts/post-quantum-accounts.md#gas), set `sigType` to `"ml-dsa-44"` or `"slh-dsa-sha2-128s"`. Include `keyId` for a delegate and omit it for a PQ root.

The upgrade itself uses `"secp256k1"`. The estimator simulates the upgrade with nonce `0` and can reject upgrade proofs signed for a nonzero nonce. Use the [CLI default gas limit for upgrades](../../core-concepts/post-quantum-accounts.md#gas).

### newl1_getKey

Reads the on-chain state of a delegated key in the `AccountKeychain` precompile, the key registry behind the native `0x76` [account-abstraction transaction](../transaction-types.md).

**Parameters**

**Account** String (REQUIRED)

* HEX String - the 20-byte account address

**KeyId** String (REQUIRED)

* HEX String - the key identifier

**BlockNumber** QUANTITY|TAG (OPTIONAL)

* Standard block tag or number, or an EIP-1898 `{"blockHash": "0x…"}` object. Defaults to `latest` (the executed tip).

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_getKey","params":["0x…","0x…"],"id":1}'
```

```jsonc
{
  "sigType": "0x0",
  "expiry": "0xffffffffffffffff",   // max uint64 = no expiry; 0x0 = never authorized or revoked
  "isRevoked": false,
  "isAdmin": false,
  "scoped": true,
  "spendLimit": "0x…",
  "spendPeriod": "0x0",
  "spent": "0x…"
}
```

Check `isRevoked` and `expiry` before interpreting `sigType`. Revoked and never-authorized keys both return `0x0` for `expiry` and `sigType`, even if the revoked key used a PQ algorithm. Only revoked keys set `isRevoked` to `true`.

For a registered key with nonzero `expiry`, the `sigType` values are `0x0` (secp256k1), `0x1` (P256), `0x2` (WebAuthn), `0x5` (ML-DSA-44), and `0x7` (SLH-DSA-SHA2-128s). To identify a revoked PQ delegate's original algorithm, call [`getPqKeyCommitment(account, keyId)`](../../core-concepts/post-quantum-accounts.md#read-key-state). Revocation preserves the algorithm and commitment.

This simulates `AccountKeychain.getKey` against executed state, so it accepts the same block locators as `eth_call`.

## Multi-Lane API

### newl1_laneConfig

Returns the [Multi-Lane](../../core-concepts/multi-lane.md) configuration for children of the current canonical head, as adopted in its Parlia snapshot.

**Parameters**

None.

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_laneConfig","params":[],"id":1}'
```

```jsonc
{
  "parentNumber": "0x13",
  "parentHash": "0x…",
  "adopted": false,
  "version": null,
  "inert": true,
  "reservationLimitBps": "0x1f40",
  "systemGasReserve": "0x1312d00",
  "laneDefs": [],
  "laneRoutes": []
}
```

This example precedes the first adoption. `inert` means all traffic routes to General. Once active, each lane definition reports `laneId`, `minGasQuotaBps`, `txTypes`, `filterScopes`, `admin`, `name`, and `description`. Routes pair `to` with `laneId`.

## MEV API

| Method | Endpoint and behavior |
|---|---|
| `newl1_getMevConfig` | Node RPC. Returns the head, epoch, snapshot hash, and resolved MEV configuration. |
| `newl1_sendPrivateTransaction(raw)` | Node RPC. Forwards one signed or proof-authorized transaction exclusively to the authenticated Gateway and returns its hash on acknowledgement. |

For direct submission to an [authenticated Gateway](gateway-api-list.md#eth_sendrawtransaction), send one signed transaction with `eth_sendRawTransaction`. On a node RPC endpoint, the same method permits ordinary validator fallback. Use `newl1_sendPrivateTransaction` on the node when fallback is unacceptable. See [MEV and the TEE Gateway](../../core-concepts/mev.md).

For [bundles](gateway-api-list.md#newl1_sendbundle) and [signed SubBlocks](gateway-api-list.md#newl1_subscribe), connect to the Gateway. Node RPC returns `-32601` for those methods.

## Privacy API

`newl1_getPrivacyChainConfig(blockTag)` accepts a block number, `"latest"`, or `"finalized"`. It returns the chain ID, pool, schema version, block hash and number, maximum system publication delay, and the enabled entry formats. Check the pool's initialization and program policy separately.

For native V1 gas estimation, send `newl1_estimateGas` an unsigned declaration as the first parameter and optionally a block tag as the second. Replace placeholders with the target chain, registered envelope, pool, and payer.

```json
{"privacyBatch":{"privacyVersion":"0x1","chainId":"0x…","pool":"0x…","envelope":"0x…","from":"0x…","nonce":"0x0","maxFeePerGas":"0x…","maxPriorityFeePerGas":"0x…","accessList":[]}}
```

The response includes the snapshot block hash and number, `configId`, `gasLimit`, `executionGas`, `gasLimitCeiling`, `privacyVersion`, and `chargeByLimit`. Use `gasLimit` when signing. For V2 EXIT use the pool's `quoteExit(bytes)`. See [Transaction Types](../transaction-types.md#0x77-shielded-transaction).

## Transaction Pool API

### newl1_getTransactionStatus

Pool-plane status of a transaction: where it sits in this node's local pool, which is a different question from "is it in a block" (`eth_getTransactionReceipt`).

**Parameters**

**Hash** String (REQUIRED)

* HEX String - the hash of the transaction

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_getTransactionStatus","params":["0x…"],"id":1}'
```

```jsonc
{
  "state": "ready",   // pending | ready | parked | emitted | ordered | evicted | removed | rejected | unknown
  "reason": null,     // set only for a terminal state, e.g. why it was evicted
  "sender": "0x…",
  "nonce": "0x0",
  "ageMs": "0xc"
}
```

`sender`, `nonce`, and `ageMs` are `null` for `unknown`. That state is ambiguous by design: it covers both "never seen" and "aged out of the bounded status ring". Treat it as "no information", not as a negative outcome. This is a local view: it answers for the node you asked, not the network. See [Transaction Lifecycle](../transaction-lifecycle.md#pool-states) for state transitions and terminal reasons.

### newl1_debugSenderSnapshot

Debug surface for one sender's live pool lane: every entry nonce-ascending with its state and age, plus the watermarks the block packer works from (`baseAtExecutedTip`, `orderedNonce`). Answers "why isn't this sender's transaction being packed" without reading node logs.

**Parameters**

**Address** String (REQUIRED)

* HEX String - the 20-byte sender address

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_debugSenderSnapshot","params":["0x…"],"id":1}'
```

```jsonc
{
  "sender": "0x…",
  "baseAtExecutedTip": "0x28",
  "orderedNonce": "0x2a",
  "entries": [
    { "nonce": "0x2a", "hash": "0x…", "state": "emitted", "ageMs": "0xc" }
  ]
}
```

`baseAtExecutedTip` is the sender nonce at the executed tip. `orderedNonce` additionally accounts for canonical transactions that have not necessarily executed yet. Either watermark may be `null` when unavailable.

## System Transaction API

### newl1_getSystemReceiptsByBlock

Receipts for a block's system transactions: slashing, deposits, finality rewards, validator-set updates, and shielded-pool drains. These run in the block executor after ordinary transactions and have no place in `transactions_root`, so they never appear in `eth_getBlockReceipts` or in the block's transaction list. This method is the only way to see them.

**Parameters**

**BlockNumber** QUANTITY|TAG (OPTIONAL)

* HEX String - an integer block number
* String `"earliest"` / `"latest"` / `"pending"` / `"safe"` / `"finalized"`

Defaults to `latest`.

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"newl1_getSystemReceiptsByBlock","params":["latest"],"id":1}'
```

Returns `null`, distinct from an empty array, when the block's system transactions haven't been committed by a descendant block yet. Because the system-tx hash index is populated only at finalized-persist time, a hash returned here can still resolve to `null` on `eth_getTransactionReceipt` until finality catches up.

## Finality API

For irreversible settlement, use the [`finalized` tag](#block-tags-and-the-two-tips). The BSC-compatible methods below can return a more recent block based on probabilistic confirmation.

### eth_getFinalizedHeader

The node walks back from the ordered head, counting distinct validators that have sealed blocks. Consecutive blocks from the same validator count once. It caps the probabilistic height at the executed tip and returns the higher of that height and the commitment-backed finalized height.

Pass `verifiedValidatorNum` as a JSON integer. Use a count from 1 through the active validator count at the ordered head, or one of these shortcuts.

| Value | Required distinct validators |
|---|---|
| `-1` | At least half |
| `-2` | At least two thirds |
| `-3` | All |

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getFinalizedHeader","params":[-2],"id":1}'
```

### eth_getFinalizedBlock

Block form of `eth_getFinalizedHeader`.

**Parameters**

The first argument uses the same integer values as [eth_getFinalizedHeader](#eth_getfinalizedheader).

**Full_transaction_flag** Boolean (REQUIRED)

* If true it returns the full transaction objects, if false only the hashes of the transactions.

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getFinalizedBlock","params":[-2,false],"id":1}'
```

### Parlia Snapshot Methods

| Method | Returns |
|---|---|
| `parlia_getSnapshot(tag?)` / `parlia_getSnapshotAtHash(hash)` | The Parlia snapshot at a block. |
| `parlia_getValidators(tag?)` / `parlia_getValidatorsAtHash(hash)` | Consensus validator addresses from the selected snapshot. |
| `parlia_getJustifiedNumber(tag?)` | Snapshot vote-data target number. |
| `parlia_getFinalizedNumber(tag?)` | Snapshot vote-data source number. |
| `parlia_getTurnLength(tag?)` | Validator turn length from the selected snapshot. |

## Others

### eth_syncing

Call with `[]`. A node catching up returns `startingBlock`, `currentBlock` and `highestBlock`. The current height follows execution. Missing or stale network observations also produce a progress object. A caught-up node returns `false`, as does a node running without a peer network.

### newl1_sentryStatus

Call with `[]` for the local authorization anchor, node ID, durable height and validator routes. A node without peer networking returns `{"available":false}`.

### newl1_getDoubleSignEvidence

Pass an optional block tag or number. Returns an array of evidence detected at that height, or `null` if the node has none.

### eth_health

Returns `true` when the RPC service can access its block provider, execution progress and finality state. A healthy node can still lag behind the network.

**Parameters**

None.

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_health","params":[],"id":1}'
```

Check [eth_syncing](#eth_syncing) alongside liveness before routing traffic to a node.

### eth_getTransactionsByBlockNumber

Get all the transactions for the given block number.

**Parameters**

**BlockNumber** QUANTITY|TAG

* HEX String - an integer block number
* String `"earliest"` / `"latest"` / `"pending"` / `"safe"` / `"finalized"`

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getTransactionsByBlockNumber","params":["0x539492"],"id":1}'
```

### eth_getTransactionReceiptsByBlockNumber

Get all receipts for the given block number. Ordinary transactions only; system-transaction receipts come from [`newl1_getSystemReceiptsByBlock`](#newl1_getsystemreceiptsbyblock).

**Parameters**

**BlockNumber** QUANTITY|TAG

* HEX String - an integer block number
* String `"earliest"` / `"latest"` / `"pending"` / `"safe"` / `"finalized"`

```bash
curl -X POST "$RPC" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getTransactionReceiptsByBlockNumber","params":["latest"],"id":1}'
```

## Error Codes

| Code | Meaning |
|---:|---|
| `-32602` | Invalid parameters. |
| `-32601` | Method unavailable on this endpoint. |
| `-38004` | The requested operation needs execution to catch up. Retry the state read or trace. A pending transaction receipt returns `null`. |
| `-38001` | Block outside the ordered chain or unknown canonical hash. Check the block reference. |
| `-32005` | Request exceeds a server limit. Inspect `data.kind` for the limit and narrow the query. |
| `-32004` | Unsupported state proof or whole-state debug request. |
| `-32003` | Gas estimation rejected the transaction before execution. Check the rejection reason and `data.class` (`A1` for static checks, `A2` for state-dependent checks). Raising the gas limit alone won't fix it. |
| `-32002` | For `data.kind` = `publicationPending`, query privacy history through `data.completeThroughBlock` and retry later for newer blocks. If a pending transaction or vote filter fell behind, recreate the filter. |
| `-32001` | Historical snapshot or receipt data unavailable. Query a node retaining that history. |
| `-32000` | Execution, admission or synchronous receipt wait failed. Inspect the message and error data. |
| `-32603` | Internal error. |
