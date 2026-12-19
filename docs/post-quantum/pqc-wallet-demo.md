---
title: PQC Wallet Demo on BNB Smart Chain
description: Deploy an ERC-4337 smart account and send test BNB with ML-DSA-65 or SLH-DSA-SHA2-128s on a local BSC network.
---

# PQC Wallet Demo

The [BNB Chain reference wallet](https://github.com/bnb-chain/erc4337-pqc-wallet-demo) creates an ERC-4337 smart account and sends 0.001 test BNB to a new recipient. It uses one UserOperation to deploy the account and a second to transfer the funds. Both operations require a post-quantum signature.

[Watch the demo](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/assets/BSC-PQC-Wallet-Demo.mp4) or [view the wallet architecture](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/assets/pq-wallet-flow.svg).

!!! warning "Use disposable test accounts only"
    Run this demo on an isolated local network with test funds. The wallet generates a fresh private key in memory and clears it when the demo ends. The demo does not save a recovery key. Never expose an unlocked RPC account to the public network.

## Prerequisites

- Node.js 20.19 or later, npm and Git.
- A running local BSC network with [Hooke active](phase-0/overview.md). The deployment and funding scripts require a funded, unlocked test account on the local node.
- An ERC-4337 bundler connected to that network with support for EntryPoint v0.8. Its validation tracer must recognize the BSC precompiles at `0x71` and `0x72`.

The repository contains the wallet and contracts. Start the node and bundler separately. Both RPC URLs must use loopback HTTP or HTTPS addresses without credentials.

## 1. Install and compile

Run the commands in the same shell from the repository root after cloning. The checkout selects the [Hooke version of the demo](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/pull/1).

```bash
git clone https://github.com/bnb-chain/erc4337-pqc-wallet-demo.git
cd erc4337-pqc-wallet-demo
git checkout --detach 4c7c30f0cec67f3a12063468e7dfdc02d9f6edb1
npm ci --prefix contract
npm run compile --prefix contract
npm ci --prefix wallet
```

## 2. Connect the node and bundler

The scripts use these defaults. Adjust the ports if your local services use different ones. [Check the precompiles](phase-0/integration.md#test-the-integration) before funding a wallet.

```bash
export BSC_RPC_URL=http://127.0.0.1:8545
export BUNDLER_RPC_URL=http://127.0.0.1:3001/rpc
```

If the node manages multiple accounts, set `DEPLOYER_ADDRESS` and `FUNDER_ADDRESS` to the corresponding unlocked test account addresses. With one account, the scripts select it automatically. Allow for deployment fees and at least 0.021 test BNB plus the funding transaction fee per run.

## 3. Configure EntryPoint and deploy the factory

If the bundler already supports an EntryPoint v0.8 deployment on this network, set `ENTRY_POINT_ADDRESS` to that address and skip the following deployment command.

```bash
ENTRY_POINT_ADDRESS=$(node contract/deploy-entrypoint.mjs)
printf 'EntryPoint %s\n' "$ENTRY_POINT_ADDRESS"
```

Configure the bundler to serve that EntryPoint as v0.8. Then deploy the factory against the same address.

```bash
export ENTRY_POINT_ADDRESS
FACTORY_ADDRESS=$(node contract/deploy-factory.mjs)
export FACTORY_ADDRESS
printf 'Factory %s\n' "$FACTORY_ADDRESS"
```

Each deployment script prints its contract address to standard output and its transaction hash to standard error. Confirm that both addresses are set before continuing.

## 4. Run a payment

Start with ML-DSA-65.

```bash
npm run demo --prefix wallet -- ml-dsa-65
```

To try SLH-DSA-SHA2-128s, run the following command separately. It creates and funds a new wallet. First check the [bundler limits](phase-0/integration.md#check-bundler-compatibility) for the larger operation.

```bash
npm run demo --prefix wallet -- slh-dsa-sha2-128s
```

## 5. Check the result

| Console output | What the demo checks |
| --- | --- |
| `Predicted wallet` | The factory computes the future account address from the algorithm, owner key hash and salt. |
| `Funded undeployed wallet` | The funder sends 0.021 test BNB to the predicted address before deployment. The wallet budgets 0.02 for gas and 0.001 for the payment. |
| `Created` | The first UserOperation deploys the smart account. The script checks the `AccountDeployed` event, deployed code and nonce of 1. |
| `Sent 0.001 BNB` | The second UserOperation sends the payment. The script confirms the recipient's balance increased by exactly 0.001 BNB and the nonce reached 2. |

The [wallet signer](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/wallet/pq.mjs) runs locally. For each operation, the [wallet script](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/wallet/user-operation.mjs) signs the final `userOpHash`. The bundler pays for the outer transaction. EntryPoint charges the smart account's deposit, which the account can top up during validation.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The bundler rejects the chain or EntryPoint | Compare `eth_chainId` on both RPC endpoints. Check that `eth_supportedEntryPoints` on the bundler lists the factory's EntryPoint. |
| Deployment or funding fails | Confirm that the selected test account appears in `eth_accounts`, can sign on the local node and has sufficient test funds. |
| Validation fails during simulation | Check that Hooke is active on the execution client and that the bundler recognizes both precompiles. Rebuild the contracts after changing demo versions. |
| The bundler rejects a large operation | The SLH-DSA operation can exceed 8,192 bytes. For isolated tests, configure the local bundler to allow the larger operation and, if necessary, a deployment `verificationGasLimit` of 500,000 or more. Public bundlers may enforce stricter limits. |

For the byte layout and signature checks, see [Phase 0 integration](phase-0/integration.md). For deployment details, see the [contract setup guide](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/contract/README.md) and [wallet instructions](https://github.com/bnb-chain/erc4337-pqc-wallet-demo/blob/main/wallet/README.md).
