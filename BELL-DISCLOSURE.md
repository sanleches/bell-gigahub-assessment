# Bell Giga Hub 2.0 (Sagemcom FAST5697) — Security Assessment and Coordinated Disclosure

**Report date:** 2026-11-15  
**Version:** 1.0  
**Classification:** TLP:AMBER — limited disclosure to Bell Canada and the device vendor for remediation  
**Prepared by:** The device owner (contact details supplied separately to Bell)  
**Device:** Bell Giga Hub 2.0, Sagemcom FAST5697, hardware `5697-000001-000`, firmware `3.11.6.4`, web UI `9.0.0-alpha2`  
**Assessment host:** An owner-controlled Ubuntu VM on the same LAN, `192.168.2.189`  
**Router address:** `192.168.2.1` (LAN side)  
**Disclosure contact:** Bell Canada Information Security Response / IPCR, `cni-nic@bell.ca`, +1-866-714-0911, PGP fingerprint `212CC0400111BC6BCE591448B266A66EC081ABAD`

---

## 1. Executive summary

The Giga Hub 2.0 web interface serves two end-of-life JavaScript libraries that contain multiple publicly documented vulnerabilities:

| Component | Version served by the router | Latest upstream at time of assessment | Status |
| --- | --- | --- | --- |
| jQuery | `1.8.3` (released 2012) | 3.7.x | End-of-life; multiple CVEs |
| Moment.js | `2.10.6` (released 2015) | 2.30.x | End-of-life; multiple CVEs |

The router-served files match the official upstream releases byte-for-byte after line-ending normalization and outer-whitespace removal. This rules out a modified or bundled fork for the tested files.

Using an isolated, network-disabled replay harness, the exact router-served jQuery bytes reproduced four historical jQuery behaviours. A patched jQuery 3.5.1 control did not reproduce any of them. A bounded timing profile of the router-served Moment.js showed superlinear growth for long duration strings, while a patched Moment.js 2.29.4 control remained effectively constant.

**However, this report does not claim a working end-to-end router exploit.** A vulnerable library version is not the same as a reachable vulnerability. The assessment did not demonstrate authentication bypass, remote code execution, configuration change, router takeover, or WAN exposure. The missing step is a proven source-to-sink path from an attacker-controlled input in the router application into the vulnerable library behaviour. The router application does contain several HTML/DOM sinks, so that path should be audited by Bell/Sagemcom.

A bounded live probe of two obvious URL input candidates (the `c` query parameter and the URL fragment) did not execute a harmless marker. The probe was intentionally stopped short of full UI initialisation because the UI attempted a `setValue` RPC call, which the harness blocked to avoid any configuration change. The live result is therefore **negative but inconclusive**, not proof that the inputs are safe.

### Overall assessment

- **Component risk:** Confirmed. Known-vulnerable, end-of-life libraries are present.
- **Exploitability through the router UI:** Not proven. The exact attacker-controlled input path was not identified.
- **Recommended priority:** Medium. Treat this as a defence-in-depth and supply-chain issue that warrants a vendor code audit, component upgrade, and CSP hardening.
- **Immediate device-owner action:** No emergency action is required based on what was demonstrated. Review the hardening items in section 9.

---

## 2. Scope, authorisation, and safety boundaries

### 2.1 Scope

- One owner-controlled Bell Giga Hub 2.0 at `192.168.2.1`.
- LAN-side HTTP/HTTPS web interface and the JavaScript assets it serves.
- Non-disruptive TCP reachability checks for a small set of common management ports.
- Offline replay of the exact downloaded assets in a disposable browser.
- Two bounded live URL input probes with harmless markers.

### 2.2 Explicit exclusions

The following were **not** performed:

- No administrator login, password guessing, credential extraction, or session hijacking.
- No router configuration changes, firmware changes, reboots, or factory resets.
- No denial-of-service, flooding, stress, or resource-exhaustion test against the router.
- No WAN-side scanning or public-exposure test. Router forwarding, UPnP, DMZ, and remote-administration settings were not reviewed.
- No exploitation of other LAN devices, the owner's servers, or the owner's data.
- No persistence, backdoor, or malware-like behaviour.

### 2.3 Isolation of the offline tests

The offline replay ran in a pinned rootless Docker container with:

- `--network=none` (network interfaces checked from inside the container);
- read-only input mount;
- all Linux capabilities dropped;
- `no-new-privileges`;
- memory, CPU, PID, and shared-memory limits;
- every browser request either fulfilled from memory or aborted.

The Chromium internal sandbox was disabled only inside that outer container boundary. The host's browser sandbox policy was not changed.

---

## 3. Device and network observations

### 3.1 Device identity

| Property | Value |
| --- | --- |
| Product | Bell Giga Hub 2.0 |
| Manufacturer / model | Sagemcom FAST5697 |
| Hardware identifier | `5697-000001-000` |
| Firmware | `3.11.6.4` |
| Web UI version | `9.0.0-alpha2` |
| Management address | `192.168.2.1` |

### 3.2 LAN TCP reachability

A non-disruptive TCP connect check from the owner's LAN host observed:

| Port | Result |
| --- | --- |
| 80/tcp | Open; plain HTTP management UI |
| 443/tcp | Open; HTTPS management UI with a self-signed certificate |
| 445/tcp | Open; SMB service reachable on the LAN |
| 22/tcp | No response within a 2-second connect timeout |
| 23/tcp | No response within a 2-second connect timeout |
| 631/tcp | No response within a 2-second connect timeout |
| 7547/tcp | No response within a 2-second connect timeout |
| 8080/tcp | No response within a 2-second connect timeout |
| 8443/tcp | No response within a 2-second connect timeout |

“No response within timeout” is not proof that a port is closed or filtered; it only records what was observed from this LAN host at that time.

Port 445 is worth a vendor/owner review. If SMB/file sharing is not intentionally used, it should be disabled. If it is intentional, it should require authentication and should never be exposed beyond the LAN.

### 3.3 HTTP response headers

The observed responses included:

```text
X-XSS-Protection: 1; mode=block
X-Frame-Options: DENY
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Server: HTTP Server
```

`HEAD /` returned `405 Method Not Allowed` on this firmware; the header evidence above is from `GET /`. The TLS certificate is self-signed: subject and issuer are both `CN=localhost, O=Sagemcom, C=US`, valid 2026-08-17 to 2028-08-16.

No `Content-Security-Policy` response header was observed. The index page references `/system-csp-production.js`, but that file is a client-side runtime; it is not a substitute for a policy delivered in the HTTP response.

The HSTS header was also observed on plain HTTP responses. HSTS is only honoured over HTTPS, so this is not a direct vulnerability, but the header should be emitted consistently on HTTPS only.

---

## 4. Findings

### F1 — jQuery 1.8.3 with multiple documented vulnerabilities

**Severity:** Medium (component-confirmed; end-to-end reachability unproven)  
**Affected asset:** `http://192.168.2.1/js/thirdParty/jquery-1.8.3.min.js`

The router serves jQuery 1.8.3. The file is 93,637 bytes with SHA-256:

```text
ba6eda7945ab8d7e57b34cc5a3dd292fa2e4c60a5ced79236ecf1a9e0f0c2d32
```

After CRLF normalization and outer-whitespace stripping, the normalized SHA-256 is:

```text
61c6caebd23921741fb5ffe6603f16634fca9840c2bf56ac8201e9264d6daccf
```

That matches the official `https://code.jquery.com/jquery-1.8.3.min.js` release.

#### Reproduced component behaviours

The following tests used the exact router-served bytes. The control used jQuery 3.5.1. Each test used a harmless in-memory marker; no router request was made by the harness.

| CVE | Behaviour tested | Router jQuery 1.8.3 | Patched control 3.5.1 |
| --- | --- | --- | --- |
| CVE-2012-6708 | Selector string misinterpreted as HTML; marker executed | **Reproduced** | Not reproduced |
| CVE-2015-9251 | Cross-origin Ajax without `dataType` executes JavaScript | **Reproduced** | Not reproduced |
| CVE-2019-11358 | `jQuery.extend(true, {}, ...)` pollutes `Object.prototype` | **Reproduced** | Not reproduced |
| CVE-2020-11023 | `<option>` wrapping turns inert markup into an active handler | Not reproduced with this payload | Not reproduced |
| CVE-2020-7656 | `load()` fails to strip a whitespace-closed `</script >` tag | **Reproduced** | Not reproduced |

CVE-2020-11022 is **not applicable** to 1.8.3: its affected range begins at 1.12.0. CVE-2020-11023 lists 1.8.3 as affected, but the public `<option>` payload did not execute in this harness. A negative synthetic result is not proof that the library is safe; it means this particular payload did not reach the vulnerable path in this test.

#### Why this matters

jQuery 1.8.3 is more than a decade old and no longer receives security fixes. The reproduced behaviours are real in the bytes the router serves. If any router UI code passes attacker-influenced data into `$()`, `.html()`, `.append()`, `.load()`, or `jQuery.extend(true, ...)`, the legacy library can turn otherwise inert data into script execution or prototype pollution.

The assessment did **not** prove that such a path exists. The router bundles do contain `.html()` and DOM-building code, including calls that construct table rows and option elements. Those sinks require a vendor taint analysis against the actual data sources, including URL parameters, server responses, device names, Wi-Fi client names, and notification content.

#### What a successful chain would require

1. An attacker-controlled value that reaches a vulnerable sink without adequate encoding or validation.
2. A delivery path to the victim's browser, such as a crafted link, a malicious LAN device, or a compromised upstream data source.
3. The victim using the router UI while the payload is present.
4. A useful post-XSS action, such as reading a session token, invoking an authenticated RPC, or changing configuration.

Only step 1 is a library issue. Steps 2–4 are application and deployment issues that were not demonstrated.

---

### F2 — Moment.js 2.10.6 with complexity/ReDoS issues

**Severity:** Low to Medium (client-side resource exhaustion; reachability unproven)  
**Affected asset:** `http://192.168.2.1/js/thirdParty/pikaday/moment.js`

The router serves Moment.js 2.10.6. The file is 107,603 bytes with SHA-256:

```text
3eea8fb6de333f256df357fb32b008255108f6f6076c26d119c370e2a3aea2a0
```

After CRLF normalization and outer-whitespace stripping, the normalized SHA-256 is:

```text
330b77f348bc97849800b9f3af7d1fe52fb6e145525ad494149d7a202c0c3cbf
```

That matches the official Moment.js 2.10.6 release.

#### Bounded duration profile

The test ran the downloaded library in a killable local Node subprocess with a 2-second cap. It fed `moment.duration("-" + "1".repeat(n))` and measured one sample per size. This is a supporting observation, not a statistical benchmark and not a router denial-of-service test.

| Input length | Router Moment 2.10.6 | Patched Moment 2.29.4 |
| --- | --- | --- |
| 1,000 | 2.395 ms | 0.045 ms |
| 2,000 | 8.071 ms | 0.048 ms |
| 4,000 | 29.446 ms | 0.053 ms |
| 8,000 | 115.579 ms | 0.073 ms |

The router version grows roughly quadratically while the patched control stays effectively constant. This is consistent with the class of issue described by CVE-2016-4055 (long input to `moment.duration`).

#### Applicable advisories

| CVE | Applicability to 2.10.6 | Notes |
| --- | --- | --- |
| CVE-2016-4055 | Affected (fixed in 2.11.2) | Long input to `duration()` causes CPU consumption |
| CVE-2017-18214 | Affected (fixed in 2.19.3) | Crafted date string causes ReDoS |
| CVE-2022-24785 | Affected by version range, but npm/server-side | Path traversal involving locale strings; not demonstrated in a browser |
| CVE-2022-31129 | Not applicable | Affected range begins at 2.18.0; 2.10.6 is older |

No malicious input path into `moment.duration()` or date parsing was identified in the router UI. The impact would be a slow or unresponsive browser tab, not a router-wide outage, unless a server-side component uses the same library in a vulnerable way.

---

### F3 — No Content-Security-Policy response header

**Severity:** Low (defence-in-depth)  
**Affected endpoint:** Router web UI responses

`X-Frame-Options: DENY` and `X-Content-Type-Options: nosniff` are present and useful. No `Content-Security-Policy` header was observed. The referenced `/system-csp-production.js` is not a policy header and cannot constrain inline handlers or unexpected script origins by itself.

A restrictive CSP would not fix the legacy libraries, but it would reduce the impact of an XSS sink by blocking inline script and unexpected script sources. For a management UI, a policy along these lines is appropriate, after testing the application's actual script and style needs:

```text
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
connect-src 'self';
object-src 'none';
base-uri 'none';
frame-ancestors 'none';
form-action 'self';
```

`'unsafe-inline'` for styles is a pragmatic starting point; script inline should be removed rather than allowed. The policy must be delivered as an HTTP response header, not only as a meta tag.

---

### F4 — SMB (TCP 445) reachable on the LAN

**Severity:** Informational / needs owner-vendor confirmation

TCP 445 was reachable from the owner's LAN host. This may be an intentional USB/file-sharing feature, but it increases the management surface of a gateway device. If the feature is not used, it should be disabled. If it is used, it should require authentication, use a modern SMB dialect, and never be reachable from the WAN.

This assessment did not authenticate to SMB, enumerate shares, or attempt any SMB exploit. The observation is limited to TCP reachability.

---

### F5 — Application HTML/DOM sinks require a vendor audit

**Severity:** Informational (no exploit demonstrated)

Static review of the downloaded application bundles found multiple HTML-building patterns, including:

- `element.append($("<option></option>").html(displayString)...)` in `main-bundle.js`;
- `$("<div>").text(value).html()` normalization patterns;
- table-row construction with `formatTime(new Date())` and step/status strings;
- notification and event rendering paths that consume server-provided data.

These are normal patterns in older UI code, and none was proven to receive attacker-controlled data. They are relevant because the same application ships jQuery 1.8.3. A focused taint review should trace every value that reaches `.html()`, `.append()`, `$()`, `.load()`, and `jQuery.extend(true, ...)`, especially:

- URL query parameters and fragments;
- server responses for device names, client names, event text, and firmware/update metadata;
- values received over unauthenticated or weakly authenticated LAN protocols;
- data from the router's own notification/event channel.

The correct fix is to use `.text()` or explicit DOM APIs for untrusted text, and to encode at the sink. Upgrading jQuery is necessary but not sufficient if the application continues to pass untrusted strings into HTML sinks.

---

## 5. What was and was not demonstrated

### Demonstrated

- The router serves exact upstream copies of jQuery 1.8.3 and Moment.js 2.10.6.
- Four historical jQuery behaviours reproduce against the router-served bytes in an isolated harness.
- A patched jQuery control does not reproduce those behaviours.
- Router-served Moment.js shows superlinear duration-parsing cost versus a patched control.
- The router exposes TCP 80, 443, and 445 on the LAN.
- The router UI responses lack a CSP header.
- Two bounded live URL probes did not execute a harmless marker, but full UI initialisation was not completed because a `setValue` call was blocked.

### Not demonstrated

- A working end-to-end XSS, CSRF, or prototype-pollution attack through the router UI.
- Authentication bypass, session theft, or administrator access.
- Remote code execution, command injection, or firmware compromise.
- Configuration change, reboot, or denial of service.
- WAN exposure or public reachability of the management UI.
- Compromise of the owner's servers, data, or other LAN devices.

The distinction matters. Publishing this as a “router takeover” would be inaccurate. It is a component and hardening report with reproducible library-level evidence.

---

## 6. Evidence and reproduction

### 6.1 Environment

| Item | Value |
| --- | --- |
| Assessment host | Owner-controlled Ubuntu VM, `192.168.2.189` |
| Container runtime | Rootless Docker, pinned Playwright image digest `sha256:6446946a1d9fd62d9ae501312a2d76a43ee688542b21622056a372959b65d63d` |
| Browser | Chromium 145.0.7632.6 |
| Playwright | 1.58.2 |
| Node.js | v24.13.0 (inside the pinned image) |
| Offline network | `--network=none`; interfaces checked inside the container |
| Live phase | Default rootless bridge, restricted to the fixed router origin and an RPC allowlist |

### 6.2 Asset collection

`collect.py` performed fixed-path, unauthenticated GET requests with no redirects and no proxy. It retained the JavaScript assets and response metadata, and deliberately did not retain the raw index HTML. The collection record is `evidence/collection.json`.

### 6.3 Offline replay procedure

```bash
cd /home/santiago/infra/bell-gigahub-assessment
npm ci
RESULT_NAME="offline-results-$(date -u +%Y%m%dT%H%M%SZ)" python3 run-offline.py
```

`run-offline.py` refuses a non-rootless Docker context and creates a new result directory. It runs `verify-components.cjs` inside the pinned image with `--network=none`, `--read-only`, `--cap-drop=ALL`, `--security-opt=no-new-privileges=true`, and resource limits. The output includes:

- `results.json` — per-test observations and request log;
- `component-regressions.png` / `.pdf` — screenshot/printable summary;
- `moment-profile.png` — duration profile.

### 6.4 Core test logic

The harness loads the downloaded router bytes from disk and intercepts every browser request. The following excerpts show the tested behaviours. Full source: `verify-components.cjs`.

**Selector-to-HTML (CVE-2012-6708):**

```js
jQuery("element[attribute='<img src=\"/missing-marker.png\" " +
       "onerror=\"window.__bellMarker=12345\">']").appendTo("#fixture");
```

**Cross-origin Ajax auto-execution (CVE-2015-9251):**

```js
jQuery.ajax({
  url: "https://fixture.invalid/fixture-script",
  timeout: 1000
}).always(resolve);
// The fixture response is: window.__bellMarker="ajax-marker";
```

**Prototype pollution (CVE-2019-11358):**

```js
const input = JSON.parse('{"__proto__":{"bellDisclosureMarker":"prototype-marker"}}');
jQuery.extend(true, {}, input);
const inherited = ({}).bellDisclosureMarker;
```

**Whitespace-closed script tag via `load()` (CVE-2020-7656):**

```js
jQuery("#fixture").load("/fixture-fragment #fragment", resolve);
// The fixture fragment contains:
// <div id="fragment"><script>window.__bellMarker="load-marker";</script ></div>
```

### 6.5 Result matrix

| CVE | Router jQuery 1.8.3 | Control jQuery 3.5.1 |
| --- | --- | --- |
| CVE-2012-6708 | Reproduced | Not reproduced |
| CVE-2015-9251 | Reproduced | Not reproduced |
| CVE-2019-11358 | Reproduced | Not reproduced |
| CVE-2020-11023 | Not reproduced | Not reproduced |
| CVE-2020-7656 | Reproduced | Not reproduced |

The control used 3.5.1 because it is the first release that fixes the 2020 issues; it is a historical comparison, not a recommendation to deploy 3.5.1 today.

### 6.6 Screenshots

![Isolated component regression evidence](offline-results-v4/run/component-regressions.png)

![Bounded Moment.js duration profile](offline-results-v4/run/moment-profile.png)

These images are generated from the harness output. They are not screenshots of a live router exploit, and the images say so.

### 6.7 Bounded live URL probe

`live-readonly.cjs` opened the real router UI in a fresh browser context for each case. It restricted traffic to the fixed router origin and allowed only:

- ordinary GET/HEAD for page and static resources;
- `logIn` with user `guest` (no administrator credentials);
- `getValue`, `getCapabilities`, `getEvents`, `getNotificationEvents`;
- `subscribeForNotification` / `unsubscribeForNotification` (in-memory session subscriptions);
- `logOut`.

Every other method was aborted and counted. In particular, a `setValue` call made during UI initialisation was blocked. That is a deliberate safety trade-off: the harness will not write to the router to make a test pass.

| Case | Navigation | Marker executed | UI initialisation | Blocked write |
| --- | --- | --- | --- | --- |
| Baseline | `/` | No | Not completed | `setValue` × 1 |
| Controller query | `/?c=element[attribute='<img ...>']` | No | Not completed | `setValue` × 1 |
| Fragment | `/#element[attribute='<img ...>']` | No | Not completed | `setValue` × 1 |

Observed RPC traffic per case included 51 `getValue` calls, 31 `subscribeForNotification` calls, 1 guest `logIn`, and 3–5 `getEvents` calls. No page errors were recorded. jQuery 1.8.3 loaded on the live page.

**Interpretation:** The two obvious URL inputs did not execute the marker. Because the UI did not finish initialising (the harness blocked its `setValue`), this is not a clean negative. It does not prove those inputs are safe, and it does not prove they are exploitable. A vendor-side review of the actual input-to-sink paths is still required.

### 6.8 Evidence hashes

| File | SHA-256 |
| --- | --- |
| `evidence/jquery-router.js` (raw) | `ba6eda7945ab8d7e57b34cc5a3dd292fa2e4c60a5ced79236ecf1a9e0f0c2d32` |
| `evidence/jquery-router.js` (normalized) | `61c6caebd23921741fb5ffe6603f16634fca9840c2bf56ac8201e9264d6daccf` |
| `evidence/moment-router.js` (raw) | `3eea8fb6de333f256df357fb32b008255108f6f6076c26d119c370e2a3aea2a0` |
| `evidence/moment-router.js` (normalized) | `330b77f348bc97849800b9f3af7d1fe52fb6e145525ad494149d7a202c0c3cbf` |
| `evidence/jquery-control.js` (3.5.1) | `f7f6a5894f1d19ddad6fa392b2ece2c5e578cbf7da4ea805b6885eb6985b6e3d` |
| `evidence/moment-control.js` (2.29.4) | `c33f09a4e1230f3075be8d2a94081108d52f62d3c30b9a238941fe80790267c6` |

The full collection record, including response headers and upstream comparison URLs, is `evidence/collection.json`.

### 6.9 Component-level proof of concept

The harness tests each behaviour in isolation. To make the risk concrete for a reader, a second artefact (`poc/poc.html`, rendered by `poc/run-poc.cjs`) loads the router's exact jQuery bytes into a realistic router-UI-shaped page and runs the three payload classes shown above, each labelled with its CVE. The same page is then rendered with the patched jQuery 3.5.1 control so the contrast is visible in one image.

These screenshots are generated from the router's own library bytes. They are **not** screenshots of the live router UI, and the page banner says so.

![Component PoC — router-served jQuery 1.8.3](poc-results/poc-router.png)

![Component PoC — patched jQuery 3.5.1 control](poc-results/poc-control.png)

The fourth reproduced behaviour, CVE-2020-7656, is sensitive to the transport used on this page and is therefore demonstrated in the `verify-components.cjs` harness rather than duplicated here; it appears in the result matrix above.

---

## 7. Risk context for the device owner

The router is the LAN gateway and the DNS/forwarding point for the owner's network. A compromise of the router would be more serious than a compromise of a single client, because the attacker could:

- observe or alter DNS answers;
- change port-forwarding or firewall rules;
- intercept or modify unencrypted LAN traffic;
- use the router as a foothold for further LAN reconnaissance.

The owner's environment also runs LAN services on TCP 443 and 1111 (restricted to `192.168.2.0/24`) and SSH on TCP 22 (allowed from any source that can reach the host). Those services keep their own authentication, but a compromised gateway could increase the opportunity for phishing, DNS manipulation, or man-in-the-middle positioning. No evidence of compromise was found.

The owner's services are LAN/Tailscale-only; no public port forwarding was added by the owner. The router's own WAN exposure was not tested and remains unverified.

### Device-owner hardening checklist

1. Change the router administrator password if it is still the default or shared. Do not reuse a password used elsewhere.
2. Disable remote administration and WAN-side management unless it is explicitly needed.
3. Disable WPS and UPnP if they are not required.
4. Review TCP 445 (SMB/file sharing). Disable it if unused; otherwise require authentication and keep it LAN-only.
5. Keep firmware updated and watch Bell/Sagemcom advisories.
6. Put IoT and guest devices on a separate guest network where possible.
7. Do not expose the management UI to the internet.
8. Keep the owner's server authentication and backups in place; a router issue does not by itself bypass application authentication.

---

## 8. Recommendations for Bell / Sagemcom

### 8.1 Immediate

1. **Upgrade jQuery** in the Giga Hub 2.0 UI from 1.8.3 to a supported release (3.7.x at time of writing), or remove the dependency. Re-test the UI after the upgrade; legacy plugins may depend on removed APIs.
2. **Upgrade Moment.js** from 2.10.6 to 2.30.x, or migrate to a maintained date library. Validate date/time and locale behaviour across the UI.
3. **Add a Content-Security-Policy response header** to all management UI responses. Start in report-only mode, fix violations, then enforce. Remove inline event handlers and inline scripts so `script-src 'self'` is usable.
4. **Audit every HTML sink** listed in F5. Trace URL parameters, server responses, device/client names, event text, and update metadata. Replace `.html()` with `.text()` or explicit DOM construction for untrusted values; encode at the sink.
5. **Review TCP 445 exposure.** Confirm whether SMB/file sharing is intentional; disable it when unused, require authentication, and ensure it is LAN-only.
6. **Add Subresource Integrity (SRI)** for third-party scripts where the build system permits it, and serve immutable, versioned assets.

### 8.2 Follow-up

7. Add a dependency inventory/SBOM and CI scanning for the web UI so end-of-life libraries are caught before release.
8. Add `Referrer-Policy`, `Permissions-Policy`, and a consistent HSTS policy on HTTPS responses. Do not rely on a client-side CSP runtime as a substitute for response headers.
9. Consider Trusted Types for DOM sinks once the CSP migration is complete.
10. Confirm whether the management UI is reachable from the WAN. If it is, restrict it to the LAN or require a VPN, and document the supported remote-access path.
11. Provide a security contact and a coordinated-disclosure process for Giga Hub firmware and UI issues.

### 8.3 What would close this report

- A fixed firmware version that ships supported jQuery and Moment.js (or equivalent replacements), with a CSP header and the DOM sinks remediated.
- Confirmation that the `setValue` call observed during UI initialisation is not attacker-influenceable and does not change security-relevant configuration.
- Confirmation that TCP 445 is intentional, authenticated, and LAN-only, or that it has been disabled.
- A statement on WAN-side management exposure.

---

## 9. Coordinated disclosure

This report is provided to Bell Canada and the device vendor for remediation. It is marked **TLP:AMBER**: it may be shared within Bell and with the relevant Sagemcom engineering/security teams, but not published or shared further without the reporter's agreement.

### Requested handling

- Acknowledge receipt within five business days.
- Confirm the affected product and firmware versions.
- Provide a triage decision and an expected fix timeline.
- Credit the reporter if a public advisory is published, using the contact details supplied separately.
- Coordinate any public disclosure. The reporter proposes a **90-day** coordination window from acknowledgment, or a shorter period if a fix is available sooner. The reporter will not publish exploit code or a public write-up before the fix or an agreed disclosure date.

### Contact

```text
Bell Canada Information Security Response / IPCR
Email: cni-nic@bell.ca
Phone: +1-866-714-0911
PGP fingerprint: 212CC0400111BC6BCE591448B266A66EC081ABAD
```

If Bell prefers its HackerOne programme for `bce.ca`, the reporter is willing to use that channel instead. The technical content of this report does not change.

---

## 10. Appendices

### A. CVE applicability summary

| CVE | Component | Affected range | 1.8.3 / 2.10.6 | Reproduced in harness |
| --- | --- | --- | --- | --- |
| CVE-2012-6708 | jQuery | < 1.9.0 | Affected | Yes |
| CVE-2015-9251 | jQuery | < 3.0.0 | Affected | Yes |
| CVE-2019-11358 | jQuery | < 3.4.0 | Affected | Yes |
| CVE-2020-11022 | jQuery | >= 1.12.0, < 3.5.0 | Not affected | Not tested |
| CVE-2020-11023 | jQuery | >= 1.0.3, < 3.5.0 | Affected by range | No (payload did not trigger) |
| CVE-2020-7656 | jQuery | < 1.9.0 | Affected | Yes |
| CVE-2016-4055 | Moment.js | < 2.11.2 | Affected | Timing profile only |
| CVE-2017-18214 | Moment.js | < 2.19.3 | Affected | Not tested |
| CVE-2022-24785 | Moment.js | >= 1.0.1, < 2.29.2 | Affected by range | Not applicable to browser path |
| CVE-2022-31129 | Moment.js | >= 2.18.0, < 2.29.4 | Not affected | Not tested |

### B. Test matrix

| Test | Router bytes | Patched control | Isolation |
| --- | --- | --- | --- |
| Selector-to-HTML | jQuery 1.8.3 | 3.5.1 | Network-disabled container |
| Cross-origin Ajax | jQuery 1.8.3 | 3.5.1 | Network-disabled container |
| Prototype pollution | jQuery 1.8.3 | 3.5.1 | Network-disabled container |
| Option wrapping | jQuery 1.8.3 | 3.5.1 | Network-disabled container |
| `load()` script close | jQuery 1.8.3 | 3.5.1 | Network-disabled container |
| Duration timing | Moment 2.10.6 | 2.29.4 | Killable local subprocess, 2 s cap |
| Live URL probe | Router UI | Baseline | Rootless container, read-only RPC allowlist |

### C. Commands and environment

```bash
# Offline component replay (creates a new result directory)
cd /home/santiago/infra/bell-gigahub-assessment
npm ci
RESULT_NAME="offline-results-$(date -u +%Y%m%dT%H%M%SZ)" python3 run-offline.py

# Bounded live probe (only with explicit owner authorisation)
LIVE_NAME="live-results-$(date -u +%Y%m%dT%H%M%SZ)" python3 run-live.py
```

`run-offline.py` and `run-live.py` both verify that the Docker context is rootless before starting. The offline runner additionally requires that the container sees only loopback interfaces.

### D. File manifest

| Path | Purpose |
| --- | --- |
| `collect.py` | Fixed-path, unauthenticated asset collector |
| `verify-components.cjs` | Offline browser regression harness |
| `run-offline.py` | Rootless, network-disabled runner |
| `poc/poc.html` | Component-level PoC page (router bytes vs patched control) |
| `poc/run-poc.cjs` | PoC screenshot runner |
| `live-readonly.cjs` | Bounded live URL probe with RPC allowlist |
| `run-live.py` | Rootless live runner |
| `evidence/collection.json` | Asset hashes, headers, upstream comparisons |
| `evidence/jquery-router.js` | Exact jQuery 1.8.3 served by the router |
| `evidence/moment-router.js` | Exact Moment.js 2.10.6 served by the router |
| `evidence/jquery-control.js` | jQuery 3.5.1 control |
| `evidence/moment-control.js` | Moment.js 2.29.4 control |
| `evidence/advisories/` | MITRE CVE JSON records used in this report |
| `evidence/static/` | Downloaded router application bundles reviewed for sinks |
| `offline-results-v4/run/` | Final offline results, screenshots, and PDF |
| `poc-results/` | Component PoC screenshots and results |
| `live-results-v2/run/` | Final bounded live probe results |

### E. Limitations

- The assessment is LAN-side only; WAN exposure and router forwarding/UPnP/DMZ settings were not reviewed.
- No administrator credentials were used; the live probe used a guest session.
- The live UI did not complete initialisation because a `setValue` RPC was blocked to avoid configuration change.
- The harness tests library behaviours, not the router application's full data flow.
- The Moment timing profile is a single sample per size, not a statistical benchmark.
- TCP “no response” results are time-bounded observations, not proof of a closed port.
- No SMB authentication, share enumeration, or SMB exploit was attempted.
- No conclusion is made about other firmware versions, hardware revisions, or carrier configurations.

---

**End of report.**
