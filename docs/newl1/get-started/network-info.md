---
title: Network Information - New L1
---

# Network Information

| Name | Value |
|---|---|
| Network Name | &lt;TBD&gt; |
| Description | High-performance EVM Layer 1 in the BNB Chain ecosystem. |
| Gateway / RPC Endpoint | [https://newl1-devnet-rpc.bnbchain.org/](https://newl1-devnet-rpc.bnbchain.org/) |
| WebSocket Endpoint | `wss://newl1-devnet-rpc.bnbchain.org/ws` |
| Chain ID | 1105 (devnet) |
| Currency Symbol | BNB |
| Block Explorer | [newL1Trace](https://3c88a668d99f13eb2b89.com/) |
| Bridge | [Native bridge](../developers/cross-chain-bridge.md) to BSC Testnet |

!!! note "Devnet stage"
    These endpoints and newL1Trace connect to the devnet, which is highly unstable and subject to breaking changes. Public testnet and mainnet have not launched. There is no New L1 faucet: to get devnet BNB, bridge tBNB from BSC Testnet with the [Cross-Chain Bridge](../developers/cross-chain-bridge.md). The values below reflect the current devnet client and may change.

## Protocol Parameters

| Parameter | Value |
|---|---|
| Consensus | enhanced Parlia (turn rotation + BLS fast finality) |
| Block interval | 200 ms |
| Turn length (blocks per validator, per rotation) | 16 |
| EVM | Ethereum's Osaka rules from block 0 ([differences](./migrate-from-bsc.md#contracts)) |
| Base fee | Pinned to `0` (BEP-222), so the priority fee is the entire price |
| Fee model | Charged on the declared gas limit, not gas used ([details](./migrate-from-bsc.md#you-pay-for-your-declared-gas-limit)) |
| Gas prices | Osaka's for every opcode and Ethereum precompile except three ([Gas Prices That Differ from Ethereum and BSC](./migrate-from-bsc.md#gas-prices-that-differ-from-ethereum-and-bsc)) |
| Per-transaction gas cap | 16,777,216 (BEP-652 / EIP-7825) |
| Max signed transaction size | 131,072 bytes (128 KiB) |
| Max contract code size | 65,536 bytes deployed, 131,072 bytes initcode |
| Block gas limit | 600,000,000 (devnet genesis) |

## Endpoints

Use the gateway / RPC endpoint above for HTTP JSON-RPC requests and the WebSocket endpoint for subscriptions. Use [newL1Trace](https://3c88a668d99f13eb2b89.com/) to inspect devnet blocks and transactions. For transports and the method set a node serves, see the [JSON-RPC Endpoint](../developers/json_rpc/json-rpc-endpoint.md).
