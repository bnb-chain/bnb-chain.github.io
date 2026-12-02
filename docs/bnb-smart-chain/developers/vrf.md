---
title: VRF on BNB Smart Chain
description: Verifiable randomness providers and subscription integration guides for BSC mainnet and testnet.
---

# VRF on BNB Smart Chain

A verifiable random function (VRF) provides randomness with a proof that smart contracts can verify. Applications can use VRF for randomized game outcomes, NFT attributes, and participant selection.

## Providers

The following providers document deployments on both BNB Smart Chain mainnet (chain ID **56**) and testnet (chain ID **97**).

| Provider | BSC mainnet | BSC testnet | Funding model |
| --- | --- | --- | --- |
| [Chainlink VRF v2.5](https://docs.chain.link/vrf/v2-5/supported-networks.md) | Supported | Supported | Subscription funded with LINK or native BNB (tBNB on testnet) |
| [Supra dVRF V3](https://docs.supra.com/dvrf/learn-supra-dvrf/networks) | Supported | Supported | Prepaid subscription deposit with consumer contract whitelisting |

Use each provider's network page for current contract addresses, fees, and request limits. Select the BSC mainnet or BSC testnet deployment for your network.

## Chainlink VRF v2.5

Use the [subscription method](https://docs.chain.link/vrf/v2-5/subscription/create-manage.md) to create and fund a subscription, then add your consumer contract to it. Configure the consumer with the coordinator address and gas lane key hash from the BNB Chain section of the [supported networks](https://docs.chain.link/vrf/v2-5/supported-networks.md) page.

Requests can be paid in LINK or native BNB. On testnet, funding the subscription with tBNB and enabling native payment avoids the need to obtain testnet LINK. Follow the [request and callback guide](https://docs.chain.link/vrf/v2-5/subscription/get-a-random-number.md) to configure payment and receive randomness through `fulfillRandomWords`.

## Supra dVRF V3

[Create a subscription](https://docs.supra.com/dvrf/build-third-party-evm-networks/create-your-subscription) using the BSC deposit contract, [whitelist your consumer contract](https://docs.supra.com/dvrf/build-third-party-evm-networks/add-contracts-to-subscription), and [deposit funds](https://docs.supra.com/dvrf/build-third-party-evm-networks/deposit-and-withdraw-funds) to cover requests. Configure the router and deposit addresses from the BNB Mainnet or BNB Testnet entry in the [network list](https://docs.supra.com/dvrf/learn-supra-dvrf/networks).

Supra charges callback transaction gas plus a service fee of **30% of that gas cost**, deducted automatically from the subscription deposit. Follow its [request and callback guide](https://docs.supra.com/dvrf/build-third-party-evm-networks/request-random-numbers) and restrict the consumer callback to the configured router.

## Test an integration

Get tBNB from the [BSC testnet faucet](./faucet.md), fund the provider subscription, and register your consumer contract. Submit a randomness request and confirm that the matching callback succeeds and stores the random result in your consumer before moving to mainnet. A deployed contract or a successful request transaction alone does not confirm that randomness was delivered.
