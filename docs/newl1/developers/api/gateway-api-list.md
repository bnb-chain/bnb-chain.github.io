---
title: Gateway API List - New L1
---

# Gateway API List

Applications and searchers use the [Gateway HTTPS and WebSocket endpoints](endpoint.md#gateway) for JSON-RPC. Use [node RPC](rpc-api-list.md) to look up blocks, receipts and finality.

| Method | Transport | Result |
|---|---|---|
| `eth_chainId` | HTTPS | Chain ID as a hex quantity |
| `eth_sendRawTransaction` | HTTPS | Transaction hash |
| `newl1_sendBundle` | HTTPS | Bundle ID, simulation context and detection coverage |
| `newl1_subscribe` | WebSocket | Subscription ID for signed SubBlocks |
| `newl1_unsubscribe` | WebSocket | Boolean indicating whether the subscription was removed |

## eth_chainId

Send an empty parameter list to get the connected network's chain ID as a hexadecimal quantity. For private delivery, verify the Gateway's registered TLS key before sending transaction bytes.

```bash
GATEWAY=https://newl1-devnet-gateway.bnbchain.org/
curl -sS "$GATEWAY" -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","id":1,"method":"eth_chainId","params":[]}'
```

## eth_sendRawTransaction

Pass one hex-encoded transaction. Replace the placeholder with the complete signed or proof-authorized bytes. The Gateway accepts standard user transactions, native AA (`0x76`) and both native privacy envelopes (`0x77` V1 and V2 EXIT).

```json
{"jsonrpc":"2.0","id":2,"method":"eth_sendRawTransaction","params":["0xRAW_TX"]}
```

The Gateway returns the hash for an accepted transaction or a known duplicate. Direct submission has no validator fallback. For a private route through a configured node, use [newl1_sendPrivateTransaction](rpc-api-list.md#mev-api).

## newl1_sendBundle

Pass one object containing signed **legacy** transactions in execution order. A typed transaction, including EIP-1559, causes the Gateway to reject the entire bundle before simulation.

```json
{"jsonrpc":"2.0","id":3,"method":"newl1_sendBundle","params":[{"transactions":["0xSIGNED_LEGACY_TX_1","0xSIGNED_LEGACY_TX_2"]}]}
```

A bundle can contain 1–32 transactions, up to 5,000,000 declared gas and 254 KiB of transaction bytes in total. The only request field is `transactions`. Pending bundles expire after 60 seconds or when execution consumes a member's nonce.

An accepted response includes `bundle_id`, `status` (`"accepted"`), `simulation_ancestor`, `simulation` and `coverage` (`supported_swaps` and `ignored_logs`). The Gateway simulates on an executed ancestor. A revert, timeout or detected sandwich rejects the bundle. If selected, the transactions stay together in the supplied order. State can change after simulation, so check each transaction's receipt separately.

## newl1_subscribe

Connect to `wss://newl1-devnet-gateway.bnbchain.org/ws` and send the following request. The only supported topic is `subblocks`.

```json
{"jsonrpc":"2.0","id":4,"method":"newl1_subscribe","params":["subblocks"]}
```

Save the subscription ID from `result`. Each `newl1_subscription` notification identifies the stream in `params.subscription`. Check `params.result.error` before decoding a chunk. The Gateway may send this field when the stream is interrupted, then end the subscription.

A successful update in `params.result` contains the validator's `permit`, chunk `index`, `previous_hash`, appended `transactions`, cumulative `lanes`, `is_last` and the Gateway `signature`.

The stream shows provisional ordering during delegated production. On interruption, reconnect, subscribe again and reconcile transaction hashes with canonical blocks through node RPC. A validator building locally can choose a different order.

## newl1_unsubscribe

On the same connection, pass the subscription ID exactly as the server returned it, preserving its JSON type. Replace the example ID below with your own.

```json
{"jsonrpc":"2.0","id":5,"method":"newl1_unsubscribe","params":[42]}
```
