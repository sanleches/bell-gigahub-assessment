#!/usr/bin/env python3
"""Explicit owner-authorized bounded live router checks; never run automatically."""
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
name = os.environ.get("LIVE_NAME", "live-results")
if not name.replace("-", "").isalnum():
    raise SystemExit("LIVE_NAME must contain only letters, digits and hyphens")
out = ROOT / name
out.mkdir(exist_ok=False)
command = [
    "docker", "--context", "rootless", "run", "--rm", "--pull=never",
    "--read-only", "--cap-drop=ALL", "--security-opt=no-new-privileges=true",
    "--user=0:0", "--pids-limit=160", "--memory=1g", "--cpus=1",
    "--shm-size=128m", "--tmpfs=/tmp:rw,nosuid,nodev,size=384m,mode=1777",
    "--env=HOME=/tmp", "--env=PLAYWRIGHT_BROWSERS_PATH=/ms-playwright",
    "--env=LIVE_OUTPUT=/output/run",
    "--mount", f"type=bind,src={ROOT},dst=/work,readonly",
    "--mount", f"type=bind,src={out},dst=/output",
    "--workdir=/work", IMAGE, "node", "/work/live-readonly.cjs",
]
result = subprocess.run(command, text=True, stdout=subprocess.PIPE,
                        stderr=subprocess.STDOUT, timeout=180)
(out / "runner.log").write_text(result.stdout)
print(result.stdout)
raise SystemExit(result.returncode)
