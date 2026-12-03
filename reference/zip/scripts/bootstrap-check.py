#!/usr/bin/env python3
from pathlib import Path
import os, platform, json

root = Path(__file__).resolve().parents[1]
report = {
    "platform": platform.platform(),
    "python": platform.python_version(),
    "root": str(root),
    "files": sorted(str(p.relative_to(root)) for p in root.rglob("*") if p.is_file()),
    "environment_keys_present": sorted(k for k in os.environ if any(x in k.upper() for x in ["OPENAI", "API", "WALLET", "PRIVATE", "SECRET", "TOKEN"])),
}
print(json.dumps(report, indent=2))
print("\nIMPORTANT: key presence is reported by variable name only; values are never printed.")
