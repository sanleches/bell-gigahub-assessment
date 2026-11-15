# Bell Giga Hub 2.0 (Sagemcom FAST5697) security assessment

**Classification: TLP:AMBER.** This repository contains security-assessment evidence for a device owned by the reporter. It is intended for Bell Canada and the relevant Sagemcom security/engineering teams for coordinated remediation. Do not publish or redistribute without the reporter's agreement.

## What this is

A reproducible, non-disruptive assessment of the JavaScript components served by the Bell Giga Hub 2.0 web UI:

- jQuery `1.8.3`
- Moment.js `2.10.6`

The exact router-served files are compared with official upstream releases and replayed in an isolated, network-disabled browser. A bounded live probe checks two URL input candidates against the real router UI without administrator credentials or configuration writes.

## What was demonstrated

- The router serves exact upstream copies of jQuery 1.8.3 and Moment.js 2.10.6.
- Four historical jQuery behaviours reproduce against the router-served bytes; a patched jQuery 3.5.1 control does not reproduce them.
- Router-served Moment.js shows superlinear duration-parsing cost vs a patched control.
- TCP 80, 443, and 445 are reachable on the LAN; no CSP header was observed.

## What was not demonstrated

- No end-to-end XSS, CSRF, prototype-pollution, authentication bypass, RCE, configuration change, reboot, DoS, or WAN exposure.
- A vulnerable library version is not proof of a reachable vulnerability. The missing piece is a proven attacker-controlled source-to-sink path in the router application.

Read `BELL-DISCLOSURE.md` for the full report, limitations, and vendor recommendations.

## Reproduce the offline evidence

Requirements: Node.js, npm, Python 3, and a rootless Docker context named `rootless`.

```bash
npm ci
RESULT_NAME="offline-results-$(date -u +%Y%m%dT%H%M%SZ)" python3 run-offline.py
```

The runner refuses a non-rootless Docker context. It starts the pinned Playwright image with `--network=none`, `--read-only`, `--cap-drop=ALL`, `--security-opt=no-new-privileges=true`, and resource limits. Every browser request is fulfilled from local memory or aborted; no router request is made by the offline harness.

## Bounded live probe

Only with explicit owner authorisation:

```bash
LIVE_NAME="live-results-$(date -u +%Y%m%dT%H%M%SZ)" python3 run-live.py
```

The live harness uses a fresh guest session, allows only read/subscription RPC methods, and blocks anything else, including the `setValue` call the UI attempts during initialisation. It does not use administrator credentials and does not change configuration.

## Layout

| Path | Purpose |
| --- | --- |
| `BELL-DISCLOSURE.md` | Full disclosure report |
| `collect.py` | Fixed-path unauthenticated asset collector |
| `verify-components.cjs` | Offline component regression harness |
| `run-offline.py` | Rootless, network-disabled offline runner |
| `poc/poc.html` | Component-level PoC page |
| `poc/run-poc.cjs` | PoC screenshot runner |
| `live-readonly.cjs` | Bounded live URL probe with RPC allowlist |
| `run-live.py` | Rootless live runner |
| `evidence/` | Router-served assets, controls, advisories, headers, hashes |
| `offline-results-v4/run/` | Final offline results, screenshots, PDF |
| `live-results-v2/run/` | Final bounded live probe results |

## Evidence integrity

`SHA256SUMS` records hashes for the report, evidence, and result files. The exact router-served jQuery and Moment.js hashes, and their upstream comparisons, are in `evidence/collection.json`.

## Disclosure contact

Bell Canada Information Security Response / IPCR  
`cni-nic@bell.ca`  
+1-866-714-0911  
PGP fingerprint `212CC0400111BC6BCE591448B266A66EC081ABAD`

## Safety

No credentials, MAC addresses, device serial numbers, customer data, or private keys are included. The router's WAN exposure, forwarding/UPnP/DMZ settings, and administrator configuration were not audited. The live harness deliberately blocks write RPCs, so its live result is negative but inconclusive.
