---
title: Quick Guide - BNB Smart Chain (BSC)
---

If you are a developer looking to build applications on the BNB Smart Chain (BSC), this document provides all the essential information you need.

## Getting Started

BNB Smart Chain (BSC) is a high-performance blockchain network.

Since BSC is EVM-compatible, your existing Ethereum smart contract skills will seamlessly transfer to BSC.

## Connecting

Here are some resources to help you get connected to the BSC network:

- [Network Information and RPC Providers](json_rpc/json-rpc-endpoint.md)
- [Wallet Configuration](./wallet-configuration.md)

## Get Tokens

BNB is the native utility token of BNB Smart Chain and is used to pay transaction fees. For the testnet, you can use the faucet to obtain test tokens on BSC.

- [BSC Testnet Faucet](./faucet.md)

### Verifiable randomness (VRF)

| Provider | Networks | Funding |
| --- | --- | --- |
| [Chainlink VRF v2.5](https://docs.chain.link/vrf/v2-5/supported-networks) | BSC mainnet and testnet (Chapel) | BNB or LINK; tBNB or test LINK on Chapel |

For the mainnet, you can withdraw tokens directly from a centralized exchange (CEX) which supports BSC network(e.g. Binance).

!!! warning
    BSCScan APIs are deprecated. Consider [BSCTrace](https://bsctrace.com) as an alternative. See the [migration guide](https://www.bnbchain.org/en/blog/migration-guide-bscscan-api-to-bsctrace-api-via-meganode).

## JSON-RPC API

Interacting with BSC requires sending requests to specific JSON-RPC API methods. BSC's APIs are compatible with Geth.
- [JSON-RPC API](json_rpc/json-rpc-endpoint.md)

## Official Developer Kit

Official tools index (SDK cards, MCP, Ask AI): [BNB Chain Developer Kit](../../developer-kit/).

## Developer Tools
- Explorer
    - [NodeReal BSC Scan](https://bsctrace.com/)
    - [BSCScan](https://bscscan.com/)
- SDK. If you are only using the SDK for Ethereum-compatible functions, then all Ethereum SDKs should work with BSC.
    - [ethers.js](https://docs.ethers.io)
    - [web3.js](https://web3js.readthedocs.io)
- Tools
    - [Remix](https://remix.ethereum.org)
    - [Hardhat](https://hardhat.org)
    - [Foundry](https://book.getfoundry.sh/)
- Indexing
    - [TheGraph](https://thegraph.com/)
    - [Covalent](https://www.covalenthq.com)
    - [Others](https://www.alchemy.com/dapps/list-of/indexing-tools-on-ethereum)
- Wallets
    - [Binance Web3 Wallet](https://www.binance.com/en/web3wallet)
    - [Metamask](https://metamask.io/)
    - [TrustWallet](https://trustwallet.com/)
    - [Particle Network](https://wallet.particle.network/)
    - [Gem Wallet](https://gemwallet.com/)
    - [OKX Wallet](https://www.okx.com/nl/web3)
    - [MathWallet](https://mathwallet.org/en-us/)
    - [Sequence.build](https://sequence.build/landing)
    - [Avatar](https://avatarwallet.io/)
- Account Abstraction
    - [Particle Network](https://wallet.particle.network/)
    - [Biconomy](https://docs.biconomy.io/supportedchains/)
    - [CyberConnect](https://cyberconnect.me/)
- Storage
    - [BNB Greenfield](https://greenfield.bnbchain.org/en)
- Data Analytics
    - [DefiLlama](https://defillama.com/chain/BSC)
    - [CoinGecko](https://www.coingecko.com/en/chains/binance-smart-chain)
    - [DappBay](https://dappbay.bnbchain.org/ranking/chain/bnb-smart-chain)

For more tools and details, you can refer to [BSC Dev Tools](https://www.bnbchain.org/en/dev-tools).

### Price feeds

| Provider | Network |
| --- | --- |
| [Atlas Oracle](https://docs.atlasoracle.io/) | BSC mainnet |
| [APRO](https://docs.apro.com/en/data-push/price-feed-contract#bnb-smart-chain-mainnet) | BSC mainnet |
