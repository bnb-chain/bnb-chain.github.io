---
title: Network Information - New L1
---

# Network Information

| Name | Value |
|---|---|
| Network Name | &lt;TBD&gt; |
| Description | High-performance EVM Layer 1 in the BNB Chain ecosystem. |
| Node RPC (HTTPS) | `https://newl1-devnet-rpc.bnbchain.org/` |
| Node WebSocket | `wss://newl1-devnet-rpc.bnbchain.org/ws` |
| Gateway (HTTPS) | `https://newl1-devnet-gateway.bnbchain.org/` |
| Gateway WebSocket | `wss://newl1-devnet-gateway.bnbchain.org/ws` |
| Chain ID | 1105 (devnet) |
| Currency Symbol | BNB |
| Block Explorer | [newL1Trace](https://3c88a668d99f13eb2b89.com/) |
| Bridge | [New L1 Bridge](https://newl1bridge.bnbchain.org/deposit) to BSC Testnet |

!!! note "Devnet stage"
    These endpoints and newL1Trace connect to the devnet, which is highly unstable and subject to breaking changes. Public testnet and mainnet have not launched. There is no New L1 faucet: to get devnet BNB, bridge tBNB from BSC Testnet with [New L1 Bridge](https://newl1bridge.bnbchain.org/deposit). The values below reflect the current devnet client and may change.

## Protocol Parameters

| Parameter | Value |
|---|---|
| Consensus | enhanced Parlia (turn rotation + BLS fast finality) |
| Block interval | 200 ms |
| Turn length (blocks per validator, per rotation) | 16 |
| EVM | Osaka from genesis on fresh devnets. Check older deployments with `eth_config`. |
| Base fee | Pinned to `0` (BEP-222), so the priority fee is the entire price |
| Fee model | Charged on the declared gas limit, not gas used ([details](./migrate-from-bsc.md#you-pay-for-your-declared-gas-limit)) |
| Per-transaction gas cap | 16,777,216 (BEP-652 / EIP-7825) |
| Block gas limit | 600,000,000 (devnet genesis) |

## Endpoints

Use the node endpoints above for HTTP JSON-RPC and node subscriptions. The [signed SubBlock stream](../core-concepts/tx-preconfirmation.md#how-to-subscribe) requires the separate TEE Gateway WebSocket adapter. Use [newL1Trace](https://3c88a668d99f13eb2b89.com/) to inspect devnet blocks and transactions. For transports and the method set a node serves, see the [Endpoint](../developers/api/endpoint.md).
