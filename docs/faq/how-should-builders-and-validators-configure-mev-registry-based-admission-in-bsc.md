---
title: "How should builders and validators configure MEV registry-based admission in BSC Geth? - BSC FAQs"
---

### How should builders and validators configure MEV registry-based admission in BSC Geth?

### Current Mainnet validator requirement (checked December 30, 2026)
All BSC Mainnet validators must upgrade to BSC Geth v1.8.3 by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Before restarting Geth with MEV enabled, configure local registry admission or trusted-sentry delegated admission as described in the [official mainnet announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Nodes with MEV disabled require no additional MEV configuration. The registry configuration details below remain applicable.

### MEV payment lane errors
In the December 16, 2026 support case, the engineering reply stated that payment lane rejection errors are reported through `mev_reportIssue` and should be visible to the builder. The observation that no such errors were found in the preceding three days was specific to that check. Absence of a payment lane error does not establish a builder registration problem.

### Builder Key Registry and release scope
[BSC Geth v1.8.3](https://github.com/bnb-chain/bsc/releases/tag/v1.8.3) supports registry-based builder admission on BSC Chapel Testnet (chain ID 97) and BSC Mainnet (chain ID 56). The change takes effect when the node upgrades to v1.8.3, independently of Hooke hard fork activation. Geth nodes with MEV enabled must configure an admission mode before restarting. Nodes with MEV disabled require no additional MEV configuration. See the [BSC Mainnet validator upgrade announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/) for the mainnet deadline and registry proxy address.

Obtain the network, chain ID, deployed registry proxy address and matching implementation ABI from the registry administrator, as directed by the [official usage guide](https://github.com/bnb-chain/good-will-alliance/blob/main/contracts/builder-key-registry/docs/usage.md). Use the proxy address, not the implementation address. The source support conversations did not confirm a deployed Chapel address.

### Validator admission modes in v1.8.3
Before restarting an MEV-enabled node, configure one of the following modes. Existing `Builders` entries or `SentryURL` alone are insufficient; without a registry address or delegated admission, the node fails to start.

The engineering reply in the December 2026 support case recommended Local admission as an additional validator-side verification step. Delegated admission uses the same builder-key validation logic at the trusted MEV Sentry. Choose according to your deployment architecture; when the sentry and validator run on the same machine or in a similarly trusted environment, Delegated admission can be considered. This is not a universal recommendation to use Delegated admission for every sentry deployment.

- **Local registry admission:** Set `ContractAddress` under `[Eth.Miner.Mev.BuilderRegistry]` to the confirmed network-specific proxy address. The node begins with an empty registry allowlist and rejects builder bids until the first successful synchronization. It reads `getBuilders()` from finalized on-chain state; the default refresh interval is 10 minutes. A failed refresh retains the last successfully synchronized allowlist. `BuilderRegistry.Enabled` is not a field in the v1.8.3 registry configuration.
- **Delegated admission:** Set `DelegateAdmissionToSentry = true` under `[Eth.Miner.Mev]` only when a trusted MEV sentry enforces the builder allowlist. Restrict access to the node's MEV JSON-RPC and gRPC endpoints to trusted sentries. This remains a supported mode in v1.8.3; the flag is not obsolete.

See the [Hooke announcement](https://docs.bnbchain.org/announce/hooke-bsc/) for admission guidance. MEV sentry operators should follow the [MEV Sentry release notes](https://github.com/bnb-chain/bsc-mev-sentry/releases) for sentry-specific configuration.

### Builder registration
Builders should provide their signing addresses, operator name and issue-reporting endpoint URL to the registry administrator. Registry admission applies to both `SendBid` and `SendBidBlock`. Builders should coordinate registration of all active bid-signing addresses with the registry administrator before validators switch to registry-based admission. Verify each address using `isBuilder(address)` on the confirmed proxy. Registration alone does not configure downstream validators or guarantee immediate acceptance.

---

Applies to: BSC Mainnet and BSC Chapel Testnet
