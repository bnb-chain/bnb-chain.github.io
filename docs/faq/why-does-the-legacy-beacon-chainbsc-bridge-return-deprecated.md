---
title: "Why does the legacy Beacon Chain\u2013BSC bridge return deprecated? - FAQs"
---

### Why does the legacy Beacon Chain–BSC bridge return deprecated?

### Answer
The legacy bridge between Beacon Chain and BSC was retired in November 2024 when BNB Chain Fusion ended cross-chain communication between those two chains. The deployed legacy relay contract intentionally returns `deprecated` for these calls. That response is expected; it is not a Pasteur regression.

Fixes for replaying historical blocks do not restore the bridge for new transfers. This answer applies to the retired Beacon Chain–BSC relay, not to other BSC bridge routes.

### References
- [Beacon Chain Final Sunset](https://docs.bnbchain.org/announce/final-sunset-bc-mainnet/)
- [Maintainer clarification](https://github.com/bnb-chain/reth-bsc/issues/625#issuecomment-6788468146)
