---
title: "MEV builders encounter \"validator hostname not found\" error when sending bids via gRPC - BSC FAQs"
---

### MEV builders encounter "validator hostname not found" error when sending bids via gRPC

### Problem
A builder receives `validator hostname not found` from MEV Sentry. A successful health check or HTTP 200 response alone does not prove bid submission works.

### Routing checks
1. Read the Sentry `validator not found` log and identify the hostname actually used for lookup. Confirm the running instance loaded the intended configuration and that the corresponding `[[Validators]]` entry has the matching `PublicHostName`. Apply configuration changes using the operator's normal restart procedure.
2. For gRPC `SendBidBlock`, send the intended validator hostname in the request body's `validator_host_name`. The current Sentry implementation requires this field and uses it to select the validator; forwarding an HTTP Host header does not replace it.
3. For JSON-RPC requests that rely on HTTP Host routing, check whether the proxy preserves the external hostname. Keep the upstream connection address separate from the public routing hostname.
4. Investigate connection-refused, malformed RLP, firewall blocks and timeouts separately, using the corresponding logs. A hostname error does not justify disabling WAF rules. Retest the actual bid submission after changes.

### References
- [gRPC request routing](https://github.com/bnb-chain/bsc-mev-sentry/blob/main/service/grpc.go)
- [Validator lookup](https://github.com/bnb-chain/bsc-mev-sentry/blob/main/service/sentry.go)
- [Configuration example](https://github.com/bnb-chain/bsc-mev-sentry/blob/main/configs/config-example.toml)

---

Applies to: BSC MEV Sentry
