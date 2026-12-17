# Taste to Data

A digital beer tasting form for Campus Brewery at Turku University of Applied
Sciences. Tasters rate each beer on their own device, and the brewery sees the
results as charts.

Built by a student team in autumn 2026. The user interface is in Finnish.

![Three steps of the tasting form on a phone](docs/images/tasting-form.png)

## Features

**For tasters**

- A step-by-step form: taster ID and glass, appearance, flavor, then detailed
  descriptors and an overall score
- Answers are kept while moving between steps
- Beers are tasted by glass letter, without showing the product name

**For the brewery**

- Password-protected results, filtered by date and glass
- Charts for flavor profile, descriptors, appearance and overall score
- Glasses can be linked to products

![Results page with a flavor profile chart](docs/images/results.png)

_The screenshots use made-up data._

## Technology

| Part     | Built with                                       |
| -------- | ------------------------------------------------ |
| Frontend | React, TypeScript, Vite, Chakra UI, Recharts     |
| Backend  | Node.js, Express, Prisma                         |
| Database | PostgreSQL                                       |
| Testing  | Vitest                                           |
| Running  | Docker Compose                                   |

The API validates every submission again on the server, limits how often forms
can be sent, and only returns results to a signed-in admin.

## Setup for a New Developer

Follow these steps after cloning the repository.

### Prerequisites

Install the following tools:

- [Node.js](https://nodejs.org/) 20 or newer, including npm
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) with Docker Compose
- Git

Make sure Docker Desktop is running before starting the database.

### Install dependencies

From the repository root (`taste_to_data`), install the frontend dependencies:

```bash
npm install
```

Install the backend dependencies:

```bash
cd backend
npm install
cd ..
```

### Configure the backend

Create `backend/.env` from the example file:

```bash
cd backend
cp .env.example .env
cd ..
```

On Windows PowerShell, use this equivalent command:

```powershell
Copy-Item backend\.env.example backend\.env
```

The default configuration connects to the PostgreSQL container defined in
`docker-compose.yml`:

```text
DATABASE_URL="postgresql://postgres:password123@localhost:5433/taste_to_data?schema=public"
POSTGRES_USER="postgres"
POSTGRES_PASSWORD="password123"
POSTGRES_DB="taste_to_data"
```

Use different values in `backend/.env` if needed, but keep the PostgreSQL
values in `docker-compose.yml` and `DATABASE_URL` consistent.

Admin login also needs your own `ADMIN_PASSWORD_HASH` and `JWT_SECRET`.
`backend/.env.example` explains how to create them.

### Start PostgreSQL with Docker

NOTE: You have to have WSL installed to run docker on windows: https://learn.microsoft.com/fi-fi/windows/wsl/about

From the repository root:

```bash
docker compose up -d
```

Confirm that the database container is running:

```bash
docker compose ps
```

The database is available at `localhost:5433`. Port `5433` is mapped to
PostgreSQL's default port `5432` inside the container.

### Generate Prisma Client and apply migrations

From the `backend` directory:

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
```

Run `npx prisma generate` again after changing the Prisma schema. When creating
a new migration during development, use:

```bash
npx prisma migrate dev --name describe_your_change
```

### Run the application

After starting PostgreSQL and applying the migrations, run both the backend and
frontend from the repository root with:

```bash
npm run dev
```

This starts the backend and frontend together. The backend runs at
<http://localhost:3000>, and its database health can be checked at
<http://localhost:3000/api/health>.

Open the URL printed by Vite, normally <http://localhost:5173>.

Press `Ctrl+C` to stop both development servers.

To run only one part of the application, use one of these commands from the
repository root:

```bash
npm run dev:frontend
npm run dev:backend
```

The backend-only command requires PostgreSQL to be running and uses the
configuration in `backend/.env`.

### Useful checks

Run the frontend type-check/build and lint checks from the repository root:

```bash
npm run build
npm run lint
```

Stop the PostgreSQL container when you are finished:

```bash
docker compose down
```

The database data is stored in the `postgres_data` Docker volume and is
preserved when the container is stopped. To remove the container and its local
database data as well, run:

```bash
docker compose down -v
```

## Production with Docker Compose

The production container serves the built frontend and Express API from one origin. PostgreSQL runs as a separate Compose service with persistent storage. Compose runs committed Prisma migrations before starting the app.

1. Copy `.env.example` to `.env` and replace the example password. Keep `POSTGRES_PASSWORD` and the password in `DATABASE_URL` in sync. If the password contains URL-reserved characters, percent-encode it in `DATABASE_URL`.
2. Build and start the services with `docker compose up --build -d`.
3. Open `http://localhost:3000` (or the configured `APP_PORT`). The results page is served at `/results`.

The database port is bound to localhost for local administration. For a managed PostgreSQL database, point `DATABASE_URL` at that database and adapt the Compose setup to omit the local `postgres` service dependency. Back up the `postgres_data` volume regularly.

To stop the services without deleting database data, run `docker compose down`. Removing the volume requires an explicit `docker compose down -v`.

## Codex CLI

https://learn.chatgpt.com/docs/codex/cli?site_locale=en

Codex CLI can be used by project contributors to review the code from the terminal. Install it globally with npm:

```bash
npm install -g @openai/codex
```

Start Codex from the project directory and sign in when prompted:

```bash
codex
```

Codex should use the repository instructions in [`AGENTS.md`](AGENTS.md). In this project, Codex is configured for code review only and must not modify files, change dependencies, or create commits.

## AGENTS.md

[`AGENTS.md`](AGENTS.md) documents the repository-specific instructions for Codex. It defines Codex's purpose, review scope, and strict read-only boundaries. Reviews should provide actionable findings about correctness, security, performance, accessibility, styling, maintainability, and tests, with the most important issues listed first.
