# Deployment

The frontend is a Vercel static deployment. The API is a Render web service
defined in the root `render.yaml`.

## Render API

Set these variables on the Render API service. Do not commit their values:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `BREVO_API_KEY`
- `BREVO_FROM_EMAIL`
- `BREVO_FROM_NAME` (defaults to `Emda Tours and Travel`)
- `CONTACT_EMAIL_TO`

Use the repository root as the Render service's root directory. The Render API
URL is `https://emdatours-travel-api.onrender.com`.

## Vercel frontend

The root `vercel.json` builds and publishes the frontend. Set these Vercel
environment variables for each environment you deploy:

- `VITE_API_URL=https://emdatours-travel-api.onrender.com`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

These Vite variables are embedded at build time. Rebuild and redeploy Vercel
after changing them. Never expose the Supabase service-role key to Vercel.

## Supabase setup

Before using the admin or communications features, run
`artifacts/emda-tours/supabase/schema.sql` in the Supabase SQL editor. Create
an admin user in Supabase Auth and set `app_metadata.role` to `admin`. The API
uses Render's free web-service plan by default and may spin down while idle.
