# Nourish — AI Nutrition Tracker

A full-stack nutrition tracking app with a clean modern UI, JWT auth, meal logging, calorie/macro tracking, and an in-app linear-regression model that personalizes calorie targets and recommendations.

- **Frontend** — React + Vite + TypeScript + TailwindCSS + shadcn/ui (artifacts/nutrition-tracker)
- **API** — Node + Express + TypeScript + Drizzle ORM (artifacts/api-server)
- **Database** — PostgreSQL (schema in `lib/db`)
- **Monorepo** — pnpm workspaces

---

## Run it on your machine

These steps assume you have downloaded and unzipped the project.

### 1. Install prerequisites

You need three things installed on your machine:

| Tool | Version | Install |
| --- | --- | --- |
| **Node.js** | 20 or newer (24 recommended) | https://nodejs.org/ |
| **pnpm** | 9 or newer | After installing Node: `npm install -g pnpm` |
| **PostgreSQL** | 14 or newer | See options below |

**Postgres options** — pick whichever you find easiest:

- **macOS** — `brew install postgresql@16 && brew services start postgresql@16`
- **Windows** — Download the installer from https://www.postgresql.org/download/windows/
- **Linux** — `sudo apt install postgresql && sudo service postgresql start`
- **Docker (any OS)** — `docker run --name nourish-pg -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16`
- **No install** — Create a free database at https://neon.tech and copy the connection string

### 2. Create the database

If you installed Postgres locally, create an empty database called `nourish`:

```bash
# macOS / Linux
createdb nourish

# Or from inside psql / pgAdmin
CREATE DATABASE nourish;
```

If you're using Docker or Neon you can skip this step — the database is already created.

### 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Open `.env` and set:

- **`DATABASE_URL`** — your Postgres connection string. For a local install with default settings:
  ```
  DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nourish
  ```
- **`SESSION_SECRET`** — any random string (32+ characters). Used to sign JWT tokens.

### 4. Install dependencies

From the project root:

```bash
pnpm install
```

This installs everything for the API server, the web app, and shared libraries in one go.

### 5. Push the database schema

This creates the tables your app needs:

```bash
pnpm --filter @workspace/db push
```

You should see `Changes applied` when it finishes.

### 6. Start the API server

In one terminal:

```bash
# Load .env so DATABASE_URL and SESSION_SECRET are available
# macOS / Linux:
set -a; source .env; set +a
pnpm --filter @workspace/api-server dev

# Windows (PowerShell):
Get-Content .env | ForEach-Object { if ($_ -match '^([^#=]+)=(.*)$') { [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2]) } }
pnpm --filter @workspace/api-server dev
```

You should see `Server listening { port: 8080, host: '0.0.0.0' }`. Leave this terminal running.

### 7. Start the web app

In a **second terminal** (also from the project root):

```bash
pnpm --filter @workspace/nutrition-tracker dev
```

You should see `Local: http://localhost:5173/`.

### 8. Open the app

Visit **http://localhost:5173** in your browser. Create an account, fill in your profile, start logging meals.

The Vite dev server proxies all `/api/*` requests to the API server on port 8080, so the frontend just works without any extra config.

---

## Common tweaks

- **API on a different port** — set `PORT=9000` in `.env`, then also set `VITE_API_PROXY_TARGET=http://localhost:9000` so the frontend knows where to find it.
- **Web on a different port** — `PORT=3000 pnpm --filter @workspace/nutrition-tracker dev`
- **Production build** — `pnpm build` builds everything. Then `pnpm --filter @workspace/api-server start` runs the API and `pnpm --filter @workspace/nutrition-tracker serve` previews the built frontend.

## Troubleshooting

- **`Error: connect ECONNREFUSED 127.0.0.1:5432`** — Postgres isn't running, or the port/credentials in `DATABASE_URL` are wrong.
- **`relation "users" does not exist`** — You skipped step 5. Run `pnpm --filter @workspace/db push`.
- **`SESSION_SECRET is not defined`** — Your shell didn't load `.env`. Re-run the `source .env` / PowerShell command from step 6 in the same terminal as the server.
- **Login returns 401 even with the right password** — You probably restarted the API with a different `SESSION_SECRET`. Old tokens become invalid; just sign in again.
- **`pnpm install` complains about the lockfile** — Run `pnpm install --no-frozen-lockfile` once to regenerate it for your platform.

## Project layout

```
.
├── artifacts/
│   ├── api-server/          # Express + Drizzle API
│   ├── nutrition-tracker/   # React + Vite frontend
│   └── mockup-sandbox/      # Design preview server (optional, Replit-only)
├── lib/
│   ├── db/                  # Drizzle schema + migrations
│   ├── api-spec/            # OpenAPI spec
│   ├── api-zod/             # Zod schemas generated from the spec
│   └── api-client-react/    # Generated TanStack Query hooks
├── .env.example
├── pnpm-workspace.yaml
└── package.json
```
