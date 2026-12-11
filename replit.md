# Emda Tours and Travel

Emda's travel website for Kenyan safaris, destinations, and tour bookings.

## Run

- `pnpm --filter @workspace/emda-tours run dev` — start the Vite frontend.
- `pnpm --filter @workspace/api-server run dev` — build and start the API.
- `pnpm --filter @workspace/emda-tours run build` — build the frontend.

## Stack

- Frontend: React, Vite, Tailwind CSS, Wouter, and Supabase Auth/Storage.
- API: Express, Supabase REST, and Brevo transactional email.
- Workspace: pnpm.

## Project layout

- `artifacts/emda-tours/` — public site, admin page, and Supabase schema.
- `artifacts/api-server/` — contact, newsletter, and health API routes.
- `lib/` — shared workspace packages.
- `render.yaml` — Render API service configuration; `vercel.json` configures the frontend.

The Vite development server proxies `/api` to the API server on port 5000 by
default. Set `API_PORT` to use a different local API port.
