---
title: "Can BSC Geth v1.8.3 reuse chain data from a v1.8.2-hotfix sentry full node? - BSC FAQs"
---

### Can BSC Geth v1.8.3 reuse chain data from a v1.8.2-hotfix sentry full node?

### Confirmed recovery scenario
In a December 2026 support case, an operator had lost the validator and fallback disks and planned to reuse chain data from a synchronized public BSC full node (a SentryNode). The source ran BSC Geth v1.8.2-hotfix with PBSS and `--pruneancient=true`; the replacement validator would run v1.8.3. The engineering reply confirmed that the data was compatible. This confirms that version/data combination in the reported case; it is not a guarantee for every datadir, storage format or client version, and the conversation did not establish the final recovery outcome.

### Safety and startup checks
Keep an independent backup and use a consistent offline copy of the chain database. Stop the source cleanly before copying; do not copy a database while it is being written. Confirm the copy is complete before starting the replacement.

Ensure that the old validator and any automated failover or restored image cannot sign concurrently with the replacement. Do not put validator signing keys onto a public sentry. See the [official validator security guidance](https://docs.bnbchain.org/bnb-smart-chain/validator/security/) and [validator risk overview](https://docs.bnbchain.org/bnb-smart-chain/validator/overview/).

Keep block production disabled while checking the replacement's configuration, database health and synchronization through its intended trusted peers. Verify that no competing instance can sign before enabling production. Peer isolation alone does not establish that the node is synchronized. Use version-specific documentation for pruning settings; this case does not establish a migration from `--pruneancient` to another flag.

### v1.8.3 MEV configuration
Follow the [current mainnet v1.8.3 announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Mainnet validators must upgrade by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Configure local registry admission or trusted-sentry delegated admission before restarting an MEV-enabled Geth node. No additional MEV configuration is needed when MEV is disabled. A public full-node SentryNode and the MEV Sentry service are different roles.

---

Applies to: BSC Geth v1.8.x+
