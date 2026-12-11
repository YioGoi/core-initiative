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
# Keep the previous release selector for an explicit rollback.
if test -f release.env; then cp release.env release.previous.env; fi
printf 'RELEASE=%s\n' "$1" > release.env
chmod 600 release.env
set -a
. ./release.env
set +a
docker compose config --quiet
docker compose up -d --wait --wait-timeout 180
# A successful health check covers /nl; validate all locales separately.
docker compose ps
