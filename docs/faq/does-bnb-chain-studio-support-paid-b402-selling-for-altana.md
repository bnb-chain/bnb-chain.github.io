---
title: "Does BNB Chain Studio support paid B402 selling for Altana? - FAQs"
---

### Does BNB Chain Studio support paid B402 selling for Altana?

### Answer
Yes. The selling guide bundled with studio-cli 0.0.16 lists `altana` as a supported PAID B402 payout wallet, alongside `evm-local`, `twak`, and `turnkey`.

Payout goes to the configured `pay_to`, or otherwise to `[wallet].address`. Register B402 merchant credentials for that exact payout address. FREE x402 bypasses B402 and has no payout.

This describes receiving seller payouts. Buyer payment compatibility depends separately on the network, asset, method and wallet; payout support does not imply every buyer payment flow is supported.

### Reference
- [studio-cli 0.0.16 selling guide](https://app.unpkg.com/@bnbagent/studio-cli@0.0.16/files/skills/references/bnbagent-studio-selling-via-b402.md#L219)

---

Applies to: studio-cli 0.0.16 documentation
