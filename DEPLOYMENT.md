# Render deployment

The root `render.yaml` defines two Render services: a static frontend and the
API service used by the contact and newsletter forms. Create a Blueprint in
Render from this repository and deploy both services.

Enter the prompted secrets in Render; do not commit them:

- **API service:** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`,
  `BREVO_API_KEY`, `BREVO_FROM_EMAIL`, and `CONTACT_EMAIL_TO`.
- **Static site:** `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- `VITE_API_HOST` is linked to the API service automatically by the Blueprint.

The frontend variables are embedded at build time. If you change them in
Render later, rebuild and redeploy the static site.

Before using the admin or communications features, run
`artifacts/emda-tours/supabase/schema.sql` in the Supabase SQL editor. Create
an admin user in Supabase Auth and set `app_metadata.role` to `admin`. The API
service uses Render's free web-service plan by default and may spin down while
idle.
