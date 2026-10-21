# Docker & Prisma

This project uses **PostgreSQL** running in Docker and **Prisma** for database management.

## Starting the Database

Start the PostgreSQL Docker container:

```bash
docker compose up -d
```

To check that the container is running:

```bash
docker compose ps
```

---

## Prisma Client

Generate the Prisma Client from the schema:

```bash
npx prisma generate
```

Run this after cloning the project or whenever necessary after changes to the Prisma schema.

---

## Database Migrations

When `schema.prisma` is changed, create a new migration:

```bash
npx prisma migrate dev --name <migration_name>
```

Use a short descriptive name explaining what changed.

For example:

```bash
npx prisma migrate dev --name add_beer_alcohol_percentage
```

Prisma will:

1. Create a new migration in `prisma/migrations/`
2. Apply the migration to the local PostgreSQL database
3. Regenerate the Prisma

---
