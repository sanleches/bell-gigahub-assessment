#!/usr/bin/env python3
"""Bounded unauthenticated GET collection. No login, RPC, writes, or scans.

Only the fixed router address and listed public assets are requested.
Responses containing cookies are never written to evidence metadata.
"""
import datetime
import hashlib
import json
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parent
ASSETS = {
    "jquery-router.js": (
        "http://192.168.2.1/js/thirdParty/jquery-1.8.3.min.js",
        "https://code.jquery.com/jquery-1.8.3.min.js",
    ),
    "moment-router.js": (
        "http://192.168.2.1/js/thirdParty/pikaday/moment.js",
        "https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.10.6/moment.js",
    ),
}
CONTROLS = {
    "jquery-control.js": "https://code.jquery.com/jquery-3.5.1.min.js",
    "moment-control.js": "https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.4/moment.js",
}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise RuntimeError("Unexpected redirect; collection stopped")


def fetch(url):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect())
    with opener.open(url, timeout=15) as response:
        data = response.read(2_000_001)
        if len(data) > 2_000_000:
            raise ValueError("Response exceeded collection limit")
        headers = {
            k: v for k, v in response.headers.items()
            if k.lower() in (
                "content-type", "content-length", "server", "x-frame-options",
                "x-content-type-options", "content-security-policy",
                "strict-transport-security",
            )
        }
        return data, {"url": url, "status": response.status, "headers": headers}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def normalize(data):
    return data.replace(b"\r\n", b"\n").strip()


def main():
    target = ROOT / "evidence"
    target.mkdir(exist_ok=True)
    if (target / "collection.json").exists():
        raise SystemExit("Evidence exists: preserve it; collect into a new directory instead")
    record = {"collected_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
              "method": "fixed-path unauthenticated GET, no redirects/proxy", "assets": []}
    for name, (router, upstream) in ASSETS.items():
        a, metadata = fetch(router)
        b, reference = fetch(upstream)
        (target / name).write_bytes(a)
        (target / name.replace("-router", "-upstream")).write_bytes(b)
        metadata.update({
            "file": name, "bytes": len(a), "sha256": sha(a),
            "normalized_sha256": sha(normalize(a)),
            "reference": reference,
            "upstream_sha256": sha(b),
            "upstream_normalized_sha256": sha(normalize(b)),
            "equal_after_crlf_normalization_and_outer_strip": normalize(a) == normalize(b),
        })
        record["assets"].append(metadata)
    for name, url in CONTROLS.items():
        data, metadata = fetch(url)
        (target / name).write_bytes(data)
        metadata.update({"file": name, "bytes": len(data), "sha256": sha(data)})
        record["assets"].append(metadata)
    # Preserve only the script references, not the potentially identifying page.
    import re
    html, metadata = fetch("http://192.168.2.1/")
    metadata["script_sources"] = re.findall(
        r'<script[^>]+src=["\']([^"\']+)', html.decode("utf-8", "replace"))
    metadata["sha256"] = sha(html)
    metadata["note"] = "Raw index HTML deliberately not retained"
    record["router_index"] = metadata
    (target / "collection.json").write_text(json.dumps(record, indent=2) + "\n")
    print(json.dumps(record, indent=2))


if __name__ == "__main__":
    main()
