#!/usr/bin/env python3
"""Build Linux images locally; only public settings enter the image build."""
import argparse
import re
import subprocess
from pathlib import Path

APPS = {"core": "core-initiative-site", **{name: f"{name}-site" for name in ("construct", "cookie", "tool", "agent", "reflection", "spoon")}}

def read_env(path):
    return dict(line.split("=", 1) for line in path.read_text().splitlines() if line and not line.startswith("#"))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--release", required=True)
    parser.add_argument("--env-dir", type=Path, required=True)
    parser.add_argument("--brand", choices=list(APPS))
    args = parser.parse_args()
    if not re.fullmatch(r"[a-z0-9][a-z0-9_.-]{1,63}", args.release):
        parser.error("Release must be a lowercase Docker tag (2-64 characters).")
    root = Path(__file__).resolve().parents[1]
    for brand, app in APPS.items():
        if args.brand and args.brand != brand:
            continue
        env = read_env(args.env_dir / f"{brand}.env")
        expected = "https://coreinitiative.nl" if brand == "core" else f"https://{brand}.coreinitiative.nl"
        if env.get("NEXT_PUBLIC_SITE_ORIGIN") != expected or not env.get("NEXT_PUBLIC_TURNSTILE_SITE_KEY"):
            raise SystemExit(f"Invalid production public configuration for {brand}")
        subprocess.run(["docker", "build", "--platform", "linux/amd64", "--progress", "plain",
            "--file", str(root / "deployment/Dockerfile"), "--tag", f"core-{brand}:{args.release}",
            "--build-arg", f"APP={app}", "--build-arg", f"SITE_ORIGIN={expected}",
            "--build-arg", f"CHALLENGE_ID={env['NEXT_PUBLIC_TURNSTILE_SITE_KEY']}",
            "--build-arg", f"CONTACT_EMAIL={env.get('NEXT_PUBLIC_CONTACT_EMAIL', brand + '@coreinitiative.nl')}",
            "--build-arg", "SITE_INDEXING=enabled", "--build-arg", f"DEPLOYMENT_VERSION={args.release}", str(root)], check=True)

if __name__ == "__main__":
    main()
