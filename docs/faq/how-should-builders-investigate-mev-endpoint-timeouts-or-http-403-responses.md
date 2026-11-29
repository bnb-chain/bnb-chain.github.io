---
title: "How should builders investigate MEV endpoint timeouts or HTTP 403 responses? - BSC FAQs"
---

### How should builders investigate MEV endpoint timeouts or HTTP 403 responses?

### Problem
A builder may encounter gRPC bidblock timeouts or HTTP 403 responses from a validator endpoint. A timeout or a failure near a particular payload size does not establish the cause.

### What to check
Record the endpoint, protocol, method, timestamp, payload size, response status and error text. Compare small and larger requests and ask the endpoint operator to correlate them with proxy, load-balancer, firewall and Sentry logs. Confirm the matching rule or configuration before changing it. Do not broadly bypass security rules based only on a suspected size boundary.

Test JSON-RPC and gRPC separately: recovery of one does not prove the other has recovered. In the source incident, JSON-RPC recovery was confirmed while gRPC remained unavailable; the precise cause of the reported 8,192-byte HTTP 403 boundary was not confirmed.

Use an alternative protocol only when the endpoint operator confirms it is supported for the required method.

---

Applies to: BSC MEV Builders and Validators
