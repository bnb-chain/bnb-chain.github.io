---
title: "What should I do when BSC legacy sync repeatedly hits the request tracker limit? - BSC FAQs"
---

### What should I do when BSC legacy sync repeatedly hits the request tracker limit?

### Current Mainnet validator requirement (checked December 30, 2026)
All BSC Mainnet validators must upgrade to BSC Geth v1.8.3 by January 3, 2027. If using MEV Sentry, upgrade it to v1.9.0 first. Before restarting Geth with MEV enabled, configure local registry admission or trusted-sentry delegated admission as described in the [official mainnet announcement](https://docs.bnbchain.org/announce/bsc-mainnet-mandatory-v183-upgrade-for-validators/). Nodes with MEV disabled require no additional MEV configuration. Do not use an older release mentioned in a historical case as the current Mainnet validator upgrade target.

### Reported behavior
A BSC Geth v1.8.2 report describes legacy synchronization repeatedly failing with `request limit reached` and `Request tracker exceeded allowance`. A full per-peer tracker can prevent new sync requests while the peer remains eligible for selection. The original cause of the accumulated requests is unconfirmed.

### Historical maintainer mitigation (December 2026 report)
At the time of the report, a maintainer recommended trying the official [v1.8.2-hotfix release](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix). That historical recommendation used binary replacement and restart; verify synchronization progress after any upgrade. Its history-sync selection change can reduce repeated selection of the same source in the conditions described in [PR #3842](https://github.com/bnb-chain/bsc/pull/3842); it does not guarantee that a tracker-saturated peer cannot be selected again.

For an affected node you administer, the report describes a local Geth console workaround: inspect `admin.peers`, identify the affected peer, and call `admin.removePeer` with that peer's full enode URL. If static-peer configuration or reconnect automation reintroduces it, update that configuration as appropriate. Peer cleanup is asynchronous; check the logs and block height afterward.

### Fix status
As of December 4, 2026, [PR #3876](https://github.com/bnb-chain/bsc/pull/3876), which proposes dropping peers on `tracker.ErrLimitReached`, remains open and unmerged. Do not describe the hotfix as a verified complete fix for this separate error-handling path.

[Original report, workaround, and maintainer guidance](https://github.com/bnb-chain/bsc/issues/3875)

---

Applies to: BSC Geth legacy history sync; reported on v1.8.2
