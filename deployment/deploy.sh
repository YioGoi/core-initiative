#!/bin/sh
# Run inside the server deployment directory after loading verified images.
set -eu
: "${1:?Usage: ./deploy.sh RELEASE}"
case "$1" in *[!a-z0-9_.-]*|'') echo "Invalid release tag" >&2; exit 1 ;; esac
cd "$(dirname "$0")"
for brand in core construct cookie tool agent reflection spoon; do
    docker image inspect "core-$brand:$1" >/dev/null
    test -r "env/$brand.env"
done
export RELEASE="$1"
docker compose config --quiet
previous=""
if test -f release.env; then previous=$(sed -n 's/^RELEASE=//p' release.env); fi
if ! docker compose up -d --wait --wait-timeout 180; then
    echo "Release failed health checks." >&2
    if test -n "$previous"; then
        echo "Restoring the previous release." >&2
        RELEASE="$previous" docker compose up -d --wait --wait-timeout 180
    fi
    exit 1
fi
# Update release records only after healthy deployment.
if test -f release.env; then cp release.env release.previous.env; fi
printf 'RELEASE=%s\n' "$RELEASE" > release.env
chmod 600 release.env
# A successful health check covers /nl; validate all locales separately.
docker compose ps
