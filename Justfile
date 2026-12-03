# Containers

set dotenv-load

dev-up:
    docker compose up -d --build --wait

dev-down:
    docker compose down

# Delete local data, restart Compose, and apply migrations.
dev-reset: dev-destroy dev-up

dev-restart:
    docker compose restart

dev-destroy:
    docker compose down -v

# Database

# Generate migration files on the host. Extra arguments go to Drizzle Kit.
[positional-arguments]
db-generate *args:
    pnpm db:generate "$@"

db-migrate:
    docker compose exec -T app pnpm db:migrate

# Sync the schema directly, for local experiments only.
db-push:
    docker compose exec app pnpm db:push

# Write a local database backup to stdout: just db-dump > ~/fil-rouge.dump
db-dump:
    @docker compose exec -T db sh -ec 'exec pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB"'

# Run Drizzle Studio on the host.
db-studio:
    pnpm db:studio

# Run Rainfrog tui in the terminal.
db-tui:
    rainfrog --url "$DATABASE_URL"

[no-cd]
pgcli database="":
    #!/usr/bin/env bash
    database="{{ database }}"
    if [[ -z "$database" ]]; then
      database="$POSTGRES_DB"
    fi

    PGPASSWORD="$POSTGRES_PASSWORD" pgcli \
      -h 127.0.0.1 \
      -p "${POSTGRES_PORT:-5432}" \
      -U "$POSTGRES_USER" \
      "$database"
