# Workspace

## Overview

Algeria Business Directory (Dalil El-Amal / دليل الأعمال الجزائري) — A full-featured bilingual business directory web app covering all 58 Algerian wilayas.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── algeria-directory/  # React + Vite frontend (Business Directory)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
│   └── src/seed.ts         # Database seeding script
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Application Features

### Pages
- **Home** — Hero with search, featured businesses, stats, categories grid
- **Directory** — Browsable/filterable business listings with sidebar filters
- **Wilayas** — All 58 Algerian wilayas with codes (01-58), searchable
- **Wilaya Detail** — Businesses per wilaya, wilaya info
- **Categories** — 20 business categories with icons
- **Business Detail** — Full business profile (contact, rating, hours, map)
- **Not Found** — 404 page

### Data
- **58 Wilayas** — All Algerian provinces with codes, capitals, regions, population, area
- **20 Categories** — Hotels, Restaurants, Healthcare, Education, Banks, Real Estate, Tech, Construction, Transport, Agriculture, Oil & Gas, Tourism, Legal, Media, Sports, Artisan, Auto, Energy, Telecom
- **52+ Businesses** — Rich seed data with real Algerian companies

## Database Schema

- `wilayas` — code, name (ar/fr), region, capital, population, area
- `categories` — name (ar/fr), icon
- `businesses` — full profile with foreign keys to wilaya + category

## API Endpoints

All at `/api` prefix:
- `GET /api/wilayas` — All 58 wilayas with businessCount
- `GET /api/wilayas/:id` — Wilaya detail
- `GET /api/categories` — All categories with businessCount
- `GET /api/businesses` — Paginated businesses (filter: wilayaId, categoryId, search, featured)
- `GET /api/businesses/featured` — Featured businesses
- `GET /api/businesses/:id` — Business detail + related businesses
- `GET /api/stats` — Directory statistics

## Commands

```bash
# Seed database
pnpm --filter @workspace/scripts run seed

# Run codegen after OpenAPI changes
pnpm --filter @workspace/api-spec run codegen

# Push DB schema changes
pnpm --filter @workspace/db run push

# Run dev servers (handled by Replit workflows)
pnpm --filter @workspace/algeria-directory run dev
pnpm --filter @workspace/api-server run dev
```
