---
title: Migrate from Binance Oracle to Atlas
description: Check the correct network, price-feed contract, and access before migrating a Binance Oracle integration.
---

# Migrate from Binance Oracle to Atlas

The [May 6, 2026 Binance announcement](https://www.binance.com/en/support/announcement/detail/246fb921aeea4d56b22197ef1b2f7a09) began a 90-day transition to [Atlas Oracle](https://docs.atlasoracle.io/). Treat old Binance Oracle addresses and integration guides as historical, not as the starting point for a new integration.

## Price feeds

- **BNB Smart Chain:** Contact Atlas to confirm the feed and contract for the exact asset pair and network. [APRO documents BSC mainnet price feeds](https://docs.apro.com/en/data-push/price-feed-contract#bnb-smart-chain-mainnet) as a separate option for new integrations.
- **opBNB and testnets:** Confirm support for the exact network before changing contracts. A BSC mainnet address is not evidence of an opBNB or testnet deployment.

Before switching, verify the contract address, decimals, and freshness rules. Test a read from your consuming contract, not only a wallet: Atlas feeds can use either open reads or an allowlist. See the [Atlas read-access reference](https://docs.atlasoracle.io/developers/api-reference/single-feed-contract).

## Verifiable randomness

Price feeds and VRF are separate services. Do not replace a Binance Oracle VRF address with an Atlas price-feed address. [Chainlink VRF v2.5](https://docs.chain.link/vrf/v2-5/supported-networks) documents deployments for BSC mainnet and Chapel. BSC support does not imply opBNB support.
