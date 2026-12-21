---
title: "How should builders check MEV payment lane errors and configure registry-based admission? - BSC FAQs"
---

### How should builders check MEV payment lane errors and configure registry-based admission?

### MEV payment lane errors
In the December 16, 2026 support case, the engineering reply stated that payment lane rejection errors are reported through `mev_reportIssue` and should be visible to the builder. The observation that no such errors were found in the preceding three days was specific to that check.

### Builder Key Registry
The [Hooke announcement](https://docs.bnbchain.org/announce/hooke-bsc/) describes registry-based builder admission as a client-level feature that does not require hard fork activation. Do not assume the hard fork timestamp alone activates registry admission.

Obtain the network, chain ID, deployed proxy address and implementation ABI from the registry administrator, as directed by the [official usage guide](https://github.com/bnb-chain/good-will-alliance/blob/main/contracts/builder-key-registry/docs/usage.md). The source support conversation did not confirm a deployed Chapel address.

Builders should coordinate registration of all active bid-signing addresses with the administrator before validators switch to registry-based admission. Verify membership using `isBuilder(address)` on the confirmed proxy. Registration does not guarantee immediate acceptance by downstream validators.

Validators choosing local registry admission configure `ContractAddress` under `[Eth.Miner.Mev.BuilderRegistry]` and verify initial synchronization. Validators delegating admission to a trusted MEV sentry use `DelegateAdmissionToSentry = true` under `[Eth.Miner.Mev]` and restrict MEV RPC access to trusted sentries. Sentry operators should follow the corresponding MEV Sentry release instructions.

---

Applies to: BSC Chapel Testnet
