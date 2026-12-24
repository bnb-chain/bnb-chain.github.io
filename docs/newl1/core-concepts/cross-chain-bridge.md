---
title: Cross-Chain Bridge - New L1
---

# Cross-Chain Bridge

The native bridge moves BNB between BNB Smart Chain (BSC) and New L1 in both directions. It is a lock-and-release bridge: BNB locked in the bridge on one chain is paid out as native BNB from the bridge's reserve on the other. Neither chain mints BNB, and there is no wrapped token, so the total BNB across both chains stays the same.

To bridge BNB, use [New L1 Bridge](https://newl1bridge.bnbchain.org/deposit). For contract integration, see [Using the Cross-Chain Bridge](../developers/cross-chain-bridge.md).

## Architecture

The bridge consists of a `TokenHub` and a `CrossChainHub` on each chain, a `BridgeGovHub` on BSC, and four groups of off-chain participants.

### Contracts

- **`TokenHub`** holds the chain's bridge reserve. It locks outgoing BNB, pays out incoming BNB, and enforces the transfer limits, the blacklist, and claims.
- **`CrossChainHub`** verifies the validator and guardian certificates on each batch of transfers, accepts each batch once, and records the outcome of every transfer. On New L1 it also holds the pause and freeze and carries out bridge governance.
- **`BridgeGovHub`** exists only on BSC. It verifies and executes BSC bridge governance and holds the BSC pause and freeze.

On New L1, `TokenHub` and `CrossChainHub` are [system contracts](../governance/system-contracts.md) deployed at genesis. On BSC all three are upgradeable proxies.

### Participants

- **Validators.** The New L1 validators also sign for the bridge. Two-thirds of the validator set must sign every batch, using BLS keys. Both chains track the current validator set: New L1 updates its copy every epoch, and on BSC a validator mirror contract advances its copy from New L1 epoch headers. Each mirror update needs both the existing validators' finality votes and a guardian certificate.
- **Guardians.** A second, independent set of five signers. Three must sign every batch, using ECDSA keys. Guardians read each batch from the source chain themselves instead of trusting the validators. Each guardian holds three separate keys: an online key that signs batches, a manually controlled key that approves BSC governance actions, and a pause key. Any single guardian's pause key can pause the bridge.
- **Relayers.** Every validator and guardian runs a relayer process. Relayers watch the source chain, exchange signatures over a peer-to-peer network, and assemble the two certificates for each batch. Submitting a batch to the destination chain is permissionless, so several relayers may submit the same one. The destination accepts each batch once and pays out each transfer at most once, so a duplicate submission only wastes gas. The relayer pays the destination gas, so the recipient doesn't need to hold BNB on the destination chain.
- **Recovery council.** BSC only. Three cold keys, two of which must sign, for emergencies only. The council can freeze the BSC bridge. Together with one of the other groups it can also replace a compromised guardian set (with the validators) or repair the BSC validator mirror (with the guardians). New L1 has no recovery council.

## Transfer Lifecycle

1. **Lock.** The sender calls `transferOut` on the source `TokenHub`, which locks the BNB and emits a `TransferLocked` event carrying the transfer's `messageId`.
2. **Finalize.** The bridge acts only on finalized source blocks: fast finality on BSC, and execution finality on New L1 (see [Consensus](./consensus.md)).
3. **Attest.** The transfers locked in one source block form a batch. Validators and guardians each derive the batch from the source chain and sign its Merkle root.
4. **Accept.** A relayer submits the root with both certificates to the destination `CrossChainHub`. It verifies both certificates and accepts the batch.
5. **Execute.** A relayer submits the batch's transfers, usually in the same transaction as the acceptance, and `CrossChainHub` checks them against the accepted root. For each transfer, the destination `TokenHub` sends the BNB to the recipient with a 10,000 gas limit. If that fails, the amount is recorded as a claim that anyone can withdraw to the recipient. A transfer that the immediate-release limit can't cover is held by the large-transfer lock first (see [Safeguards](#safeguards)).

A transfer usually completes within a few seconds, most of it spent waiting for the source chain to finalize.

## Safeguards

- **Two independent quorums.** Every transfer needs both the validator and the guardian certificate, so neither group can release funds on its own.
- **Reserve-backed payouts.** Each `TokenHub` pays out only from BNB locked on its own chain, so a forged release can never take more than that chain's reserve holds.
- **Release rate limit.** A token bucket caps how much BNB a chain releases over time, counting each transfer's amount plus its fee. Transfers beyond it wait until the bucket refills. They never fail.
- **Large-transfer lock.** A second, smaller token bucket, the immediate-release limit, caps how much BNB the destination pays out at once. If what is left in it can't cover a transfer's amount plus its fee, the fee is paid but the amount is held for a lock period before anyone can release it. A transfer larger than the bucket's full size is therefore always held. During the lock, governance can void a forged transfer.
- **Per-transfer cap.** `transferOut` rejects any single transfer above a cap.
- **Pause.** Any single guardian can pause a chain's bridge. New transfers and deliveries on that chain stop, but claims and expired large-transfer locks can still be withdrawn. Lifting a pause takes a governance action and its delay.
- **Recovery freeze.** The validators or the guardians can each freeze a chain's bridge on their own, and on BSC the recovery council can too. A freeze also blocks withdrawals and large-transfer releases, and it stops the lock clock. On BSC, lifting it takes all three groups together. On New L1, it takes a governance proposal.

Paused or frozen transfers are delayed, never lost.

## Governance

Every routine bridge governance action starts as a proposal in New L1's token-weighted [governance](../governance/overview.md) and executes through its `Timelock`.

- **On New L1**, the `Timelock` calls `CrossChainHub` directly to change rate limits and other parameters, update the blacklist, lift a pause, clear a freeze, declare transfers failed, void a locked transfer, or rotate the guardians. These actions need no validator or guardian certificate, and the only delay is the `Timelock` delay.
- **On BSC**, the proposal records an approval in New L1's `CrossChainHub`. Once that approval is final, the validators and the guardians each sign the action, and `BridgeGovHub` verifies both certificates and queues it. After a delay anyone can execute it, and the validators and guardians together can cancel it during the delay. This path covers upgrades, rate limits and other parameters, blacklists, guardian and council rotation, lifting a pause, declaring transfers failed, and voiding a locked transfer. Voiding a locked transfer, tightening a limit, and adding an address to the blacklist take effect without a delay.

The BSC recovery actions, replacing a compromised guardian set, repairing the validator mirror, and clearing a freeze, need the recovery council instead of a New L1 proposal.

The bridge never refunds on its own. If a transfer can never be delivered, for example because its recipient is blacklisted, governance declares it failed on the destination chain, which permanently blocks its delivery. The next time that transfer's batch is executed on the destination, the destination records an acknowledgement of the failure. The validators and guardians sign the acknowledgements as a batch of their own, and a relayer delivers it to the source chain, which refunds the sender the amount plus half the delivery fee, rounded up. The refund is paid out like a delivery: it is sent to the sender, recorded as a claim if that fails, and subject to the same limits and lock. A transfer can never be both delivered and refunded.

## Fees

The sender pays a delivery fee with each transfer. On delivery it is split 40% to the account that executed the delivery, 40% to the validators that signed, and 20% to the guardians that signed. The shares are withdrawn as claims on the destination `TokenHub` rather than sent directly. On a refund, the half of the fee that the sender doesn't get back is split the same way.
