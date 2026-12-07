---
title: VRF on BNB Smart Chain
description: Verifiable randomness and funding options for BSC mainnet and testnet.
---

# VRF on BNB Smart Chain

A verifiable random function (VRF) provides randomness with a proof that smart contracts can verify. Applications can use VRF for randomized game outcomes, NFT attributes, and participant selection.

## Providers

Chainlink VRF v2.5 documents deployments on both BNB Smart Chain mainnet (chain ID **56**) and testnet (chain ID **97**).

| Provider | BSC mainnet | BSC testnet | Funding model |
| --- | --- | --- | --- |
| [Chainlink VRF v2.5](https://docs.chain.link/vrf/v2-5/supported-networks.md) | Supported | Supported | Subscription funded with LINK or native BNB (tBNB on testnet) |

Use each provider's network page for current contract addresses, fees, and request limits. Select the BSC mainnet or BSC testnet deployment for your network.

## Chainlink VRF v2.5

Use the [subscription method](https://docs.chain.link/vrf/v2-5/subscription/create-manage.md) to create and fund a subscription, then add your consumer contract to it. Configure the consumer with the coordinator address and gas lane key hash from the BNB Chain section of the [supported networks](https://docs.chain.link/vrf/v2-5/supported-networks.md) page.

Requests can be paid in LINK or native BNB. On testnet, funding the subscription with tBNB and enabling native payment avoids the need to obtain testnet LINK. Follow the [request and callback guide](https://docs.chain.link/vrf/v2-5/subscription/get-a-random-number.md) to configure payment and receive randomness through `fulfillRandomWords`.

## Native direct funding

For a one-off request, [use direct funding](https://docs.chain.link/vrf/v2-5/direct-funding/get-a-random-number) and the VRF wrapper listed for your network. Set native payment and fund the consumer contract with enough BNB or tBNB to cover the wrapper's quoted request cost. This route does not require a subscription or testnet LINK, but still requires tBNB for the request and transaction gas.

## Test an integration

Get tBNB from the [BSC testnet faucet](./faucet.md), then fund your subscription and register the consumer, or fund your direct-funding consumer. Submit a randomness request and confirm that the matching callback succeeds and stores the random result in your consumer before moving to mainnet. A deployed contract or a successful request transaction alone does not confirm that randomness was delivered.
