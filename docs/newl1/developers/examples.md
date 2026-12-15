---
title: Examples - New L1
---

# Examples

The examples illustrate the proposed New L1 RPC workflow. To run them, use the matching client release and devnet configuration supplied by the protocol team. Set the required endpoint variables and test with a development account before using a funded account:

```bash
RPC=https://newl1-devnet-rpc.bnbchain.org/
NODE_WS=wss://newl1-devnet-rpc.bnbchain.org/ws
GATEWAY_WS=wss://newl1-devnet-gateway.bnbchain.org/ws
SK=       # funded private key
FROM=     # its address
TO=       # any recipient

rpc() { curl -s $RPC -H 'content-type: application/json' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"$1\",\"params\":${2:-[]}}" \
  | jq -c '.result // .error'; }
```

Needs `curl` and `jq`. Sending transactions uses Foundry's `cast` or `newl1-cli` for the post-quantum example; the subscription uses any WebSocket client.

!!! note "Devnet stage"
    The endpoints above connect to the devnet, which is highly unstable and subject to breaking changes. Public testnet and mainnet have not launched. See [Network Information](../get-started/network-info.md) for network parameters and the newL1Trace explorer. These are protocol demonstrations, not an ecosystem showcase.

## Ordering, Execution, and Finality Move Separately

```bash
rpc eth_blockNumber                      # executed tip (no params = "latest")
rpc eth_blockNumber '["finalized"]'      # newest commitment under the finalized block
rpc eth_blockNumber '["safe"]'           # same, under the justified block
```

Poll them in a loop and they advance independently. For the ordered tip plus both consensus pointers in one frame, send `{"jsonrpc":"2.0","id":1,"method":"newl1_subscribeNewHeads","params":[]}` over `NODE_WS`.

## Watch Pre-confirmations Live

Connect a WebSocket client to `GATEWAY_WS` and send this subscription request.

```json
{"jsonrpc":"2.0","id":1,"method":"newl1_subscribe","params":["subblocks"]}
```

Keep the connection open for `newl1_subscription` updates. Match your transaction in the signed chunks, then check its canonical inclusion through the node RPC. See [Transaction Pre-confirmation](../core-concepts/tx-preconfirmation.md).

## Follow One Transaction Through Every Stage

```bash
TX=$(cast send --private-key $SK --legacy --gas-price 1000000000 --gas-limit 21000 \
  --rpc-url $RPC $TO --value 1 --async)

rpc newl1_getTransactionStatus          "[\"$TX\"]"   # pool-plane state: ready/parked/ordered/…
rpc eth_getTransactionByHash            "[\"$TX\"]"   # check blockHash and blockNumber for ordering
rpc eth_getTransactionReceipt           "[\"$TX\"]"   # null until the receipt is available
```

Gateway streaming is optional. The node reports ordering, then execution and finality. The receipt can be `null` while execution is pending or when the hash is unknown. A `null` receipt response does not establish transaction failure.

## Prove You're Charged for the Gas Limit, Not Gas Used

Send a plain transfer with a deliberately padded limit:

```bash
TX=$(cast send --private-key $SK --legacy --gas-price 1000000000 --gas-limit 100000 \
  --rpc-url $RPC $TO --value 1 --async)
rpc eth_getTransactionReceipt "[\"$TX\"]" | jq '{gasUsed, effectiveGasPrice}'
```

`gasUsed` comes back as `0x186a0` (100,000), the declared limit, not the 21,000 a transfer actually burns. You paid `effectiveGasPrice × 100000`. Compare against what the work really costs:

```bash
rpc eth_estimateGas "[{\"from\":\"$FROM\",\"to\":\"$TO\",\"value\":\"0x1\"}]"   # 0x5208 = 21000
```

Estimation runs with charge-by-limit disabled, so it measures real usage. [Details](../get-started/migrate-from-bsc.md#you-pay-for-your-declared-gas-limit).

## Sign a Transaction with a Post-Quantum Key

Use `newl1-cli` v0.1.3 with a matching devnet node. Use the `rpc` helper above and set `RPC`, `FROM`, and `TO`. The commands check the [devnet chain ID](../get-started/network-info.md) (1105). Use a fresh development account with enough devnet BNB for gas. `FROM` must be the address of the secp256k1 key in `./root.hex`. This example does not use `SK`.

!!! warning "Back up both keys"
    [Registering a PQ root](../core-concepts/post-quantum-accounts.md#register-a-root) is a one-time operation. The original key can still spend funds and cannot replace a lost PQ root. Keep both files private. The generated JSON contains an unencrypted secret seed.

### Register the PQ Root

Start with an existing `root.hex` file containing the 32-byte private key in hex, optionally prefixed with `0x`. On Unix, only the owner may have access. Generate the PQ key once and submit the upgrade with the classical key. Leave `--gas-limit` unset for this step because of the [nonce restriction on upgrade estimates in v0.1.3](../core-concepts/post-quantum-accounts.md#gas).

```bash
chmod 600 ./root.hex
newl1-cli pq keygen --algorithm ml-dsa-44 --out ./pq-root.json
UPGRADE=$(newl1-cli pq upgrade --rpc "$RPC" --chain-id 1105 \
  --key-file ./root.hex --pq-key ./pq-root.json)
rpc eth_getTransactionReceipt "[\"$UPGRADE\"]"
```

If the receipt is `null`, repeat only the receipt query. Check for `status: "0x1"` and [wait for the registration to be committed](../core-concepts/post-quantum-accounts.md#when-the-key-becomes-usable). Then check the account.

```bash
newl1-cli pq status --rpc "$RPC" --account "$FROM"
```

Expect `mode` to be `dual-stack` and `algorithm` to be `ML-DSA-44`. The output also includes the registration height (`upgradedAt`) and the public-key commitment. The status command reads `latest`, so it can see an upgrade before the chain commits it.

### Send One Wei

The account pays for the entire declared gas limit. Estimate the transfer using the CLI's default fee caps (2 gwei maximum, 1 gwei priority). [`newl1_estimateGas`](./api/rpc-api-list.md#newl1_estimategas) returns `gasLimit` as a hex quantity such as `0xc8760`. The CLI expects the decimal value (`821088`) for `--gas-limit`.

```bash
PARAMS=$(jq -nc --arg account "$FROM" --arg to "$TO" '[{
  account: $account, sigType: "ml-dsa-44",
  maxFeePerGas: "0x77359400", maxPriorityFeePerGas: "0x3b9aca00",
  calls: [{to: $to, value: "0x1"}]
}]')
if GAS_HEX=$(rpc newl1_estimateGas "$PARAMS" | jq -er '.gasLimit // error(.message)'); then
  GAS_LIMIT=$(printf '%d' "$GAS_HEX")
  TX=$(newl1-cli pq sign --rpc "$RPC" --chain-id 1105 \
    --account "$FROM" --pq-key ./pq-root.json --to "$TO" --value 1 \
    --gas-limit "$GAS_LIMIT") &&
    rpc eth_getTransactionReceipt "[\"$TX\"]"
fi
```

Use the original account address for `--account`. `pq sign` submits the transaction and prints its hash. Check for receipt type `0x76` and status `0x1`.

### Try a Delegate

The following example gives a test key ten minutes of access. The v0.1.3 CLI grant has no call scope or spending limit. Use [`authorizePqKey`](../core-concepts/post-quantum-accounts.md#delegate-access) directly if you need those restrictions.

```bash
newl1-cli pq keygen --algorithm slh-dsa-sha2-128s --out ./pq-delegate.json
GRANT=$(newl1-cli pq authorize-key --rpc "$RPC" --chain-id 1105 \
  --account "$FROM" --pq-key ./pq-root.json --new-key ./pq-delegate.json \
  --expiry "$(( $(date +%s) + 600 ))")
rpc eth_getTransactionReceipt "[\"$GRANT\"]"
```

Wait for a successful, committed grant as above. Pass the delegate's `keyId` from `keygen` to `pq status` and check that `active` is `true`. Include `--delegate` when signing.

```bash
KEY_ID=$(jq -r .keyId ./pq-delegate.json)
newl1-cli pq status --rpc "$RPC" --account "$FROM" --key-id "$KEY_ID"
TX=$(newl1-cli pq sign --rpc "$RPC" --chain-id 1105 --delegate \
  --account "$FROM" --pq-key ./pq-delegate.json --to "$TO" --value 1)
rpc eth_getTransactionReceipt "[\"$TX\"]"
```

For offline signing, supply `--offline`, `--chain-id`, and the account's `--nonce` to `upgrade`, `authorize-key`, or `sign`. The command prints a signed transaction that anyone can broadcast. Keep it private until you are ready to submit it.

## Read the Chain's Own Features

```bash
rpc newl1_laneConfig                                    # live Multi-Lane quota + routes
rpc newl1_getKey "[\"$ACCOUNT\",\"$KEY_ID\"]"           # AA delegated-key state
rpc newl1_getSystemReceiptsByBlock '["latest"]'         # slashing/reward/validator-set txs
rpc eth_getProof '[]'                                   # -32004: LtHash, not an MPT
```

`newl1_getSystemReceiptsByBlock` is the only way to see system transactions; they never appear in `eth_getBlockReceipts` or the block's transaction list.

See the [RPC API List](./api/rpc-api-list.md) and [Gateway API List](./api/gateway-api-list.md) for parameters and response shapes.
