#!/usr/bin/env python3
"""Run the evidence harness in a pinned, network-disabled rootless container."""
import json
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parent
IMAGE = "mcr.microsoft.com/playwright@sha256:6446946a1d9fd62d9ae501312a2d76a43ee688542b21622056a372959b65d63d"
security = json.loads(subprocess.check_output(
    ["docker", "--context", "rootless", "info", "--format", "{{json .SecurityOptions}}"],
    text=True, timeout=15))
if "name=rootless" not in security:
    raise SystemExit("Refusing non-rootless Docker")
name = os.environ.get("RESULT_NAME", "offline-results")
if not name.replace("-", "").isalnum():
    raise SystemExit("RESULT_NAME must contain only letters, digits and hyphens")
out = ROOT / name
out.mkdir(exist_ok=False)
# The harness creates /output/run itself, preserving prior result sets.
command = [
    "docker", "--context", "rootless", "run", "--rm", "--pull=never",
    "--network=none", "--read-only", "--cap-drop=ALL",
    "--security-opt=no-new-privileges=true",
    "--user=0:0", "--pids-limit=160", "--memory=1g", "--cpus=1",
    "--shm-size=128m", "--tmpfs=/tmp:rw,nosuid,nodev,size=384m,mode=1777",
    "--env=HOME=/tmp", "--env=PLAYWRIGHT_BROWSERS_PATH=/ms-playwright",
    "--env=BELL_OFFLINE_CONTAINER=1", "--env=RESULT_DIR=/output/run",
    "--mount", f"type=bind,src={ROOT},dst=/work,readonly",
    "--mount", f"type=bind,src={out},dst=/output",
    "--workdir=/work", IMAGE, "node", "/work/verify-components.cjs",
]
# Container UID 0 maps to the unprivileged host user, NOT host root.
# This also permits reading the user's private 0600 evidence without chmodding it.
try:
    result = subprocess.run(command, text=True, stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT, timeout=90)
    (out / "runner.log").write_text(result.stdout)
    print(result.stdout)
    raise SystemExit(result.returncode)
finally:
    out.chmod(0o755)
