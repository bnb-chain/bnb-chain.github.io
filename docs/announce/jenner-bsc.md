# Jenner Upgrade of BSC

<div class="doc-announce-info">
    <span class="version-tag">Hardfork</span>
</div>

## Upgrade Timeline
The Jenner upgrade happened at:

- Testnet: October 29, 2026, at 02:30 UTC.
- Mainnet: December 8, 2026, at 02:30 UTC.

## Version requirements for the Jenner hard fork
[v1.8.2](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2) is the hard fork release for BSC Mainnet; the HF name is Jenner. Reth-BSC nodes use [v0.1.4](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.4), which sets the same activation time. All BSC Mainnet nodes **must run v1.8.2 or later (or Reth-BSC v0.1.4 or later)**: Jenner activated on Mainnet on December 8, 2026, at 02:30 UTC.

Recommended versions now:

- BSC: [v1.8.2-hotfix](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix), recommended especially for public P2P nodes (fixes a BlobPool deadlock that could stall block sync).
- Reth-BSC: [v1.0.0](https://github.com/bnb-chain/reth-bsc/releases/tag/v1.0.0).

There are 3 BEPs in Jenner, as listed in [BEP-718: Hardfork Meta-Jenner](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-718.md):

- [BEP-702](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-702.md): Compliant Asset Standard on BNB Smart Chain
- [BEP-703](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-703.md): Payment Lane on BNB Smart Chain
- [BEP-706](https://github.com/bnb-chain/BEPs/blob/master/BEPs/BEP-706.md): Millisecond-Precision Block Timestamp Precompile

## Key Highlight

- BEP-702 introduces CAS20, a protocol-native fungible token standard for compliant assets (stablecoins and tokenized real-world assets), implemented as stateful precompiled contracts rather than deployed bytecode. Compliance controls — transfer policies backed by shared allow/blocklists, per-feature pause, and role-separated mint, burn and seizure — are built into the protocol.

- BEP-703 reserves a governable fraction (default 5%) of every block's gas as the Payment Lane, dedicated to payment transactions — bare BNB transfers and transactions to governance-listed payment contracts — so that payments remain includable even when the network is congested by general traffic.

- BEP-706 adds a precompile that exposes the block timestamp at millisecond precision to smart contracts, enabling on-chain applications that need sub-second timing on BSC's fast blocks.

- BEP-675 Enhancements (no hard fork required): the same release ships several robustness improvements to builder-proposed blocks introduced in Pasteur: revoking a builder upon cross-validator bad block evidence, a gRPC `SendBidBlock` API, rejecting BidBlocks with a zero state root, and persisting BidBlock revocations across restarts, etc.

## Upgrade Notice

New flag introduced in this release (no hard fork required, related to the BEP-675 enhancements):

- `--mev.grpc.disable`: disables the BEP-675 BidBlock gRPC service (`BidBlockService`). The gRPC transport is enabled by default when MEV is on; set this flag to opt out. The service port defaults to `8552` (configurable via `[Miner.Mev] GRPCPort` in config.toml).

No flags or configuration fields are removed in this release. If you are upgrading from v1.7.x or v1.8.0-alpha, first review the [v1.8.0-alpha](https://github.com/bnb-chain/bsc/releases/tag/v1.8.0-alpha) and [v1.8.1](https://github.com/bnb-chain/bsc/releases/tag/v1.8.1) upgrade notes for removed configuration fields, RPC changes and MEV gRPC settings. Otherwise a simple binary replacement is sufficient to upgrade; see the [v1.8.2 release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2) for details.
