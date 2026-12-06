#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

compose() {
    docker compose --env-file .env.staging -f compose.staging.yml "$@"
}

export STAGING_IMAGE="${STAGING_IMAGE:-ghcr.io/fil-rouge-2027/fil-rouge-2027:staging-test}"
compose pull app

# Pin the pulled image so migration and startup use the same release.
STAGING_IMAGE=$(docker image inspect --format '{{index .RepoDigests 0}}' "$STAGING_IMAGE")
image_id=$(docker image inspect --format '{{.Id}}' "$STAGING_IMAGE")
app=$(compose ps --status running --quiet app)
if [ -n "$app" ] && [ "$(docker inspect --type container --format '{{.Image}}' "$app")" = "$image_id" ]; then
    echo 'Staging app is already up to date.'
    exit 0
fi

compose run --rm -T --pull never migrate
compose up -d --no-deps --pull never app
