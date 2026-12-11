# Deployment

The Next.js site runs on Vercel. The standalone login API runs on Render; the Vercel route at `/api/admin-login` securely proxies login requests and sets the session cookie for the site domain.

## 1. Deploy the API to Render

Create a Render Blueprint from this repository and select `render.yaml`. The service uses `backend/` as its root and exposes `GET /health` and `POST /api/admin-login`.

Set the prompted secrets in Render:

- `EMDA_ADMIN_EMAIL`: the studio login email.
- `EMDA_ADMIN_PASSWORD`: a unique, strong studio password.
- `EMDA_SESSION_SECRET`: a randomly generated secret with at least 32 characters. For example, generate one locally with `openssl rand -base64 32`. Keep it private; this same value is required in Vercel.

After deployment, check `https://<render-service>.onrender.com/health`.

## 2. Deploy the site to Vercel

Import the same repository into Vercel with the repository root as the project root. Add these environment variables for every environment you deploy:

- `BACKEND_API_URL`: the Render service origin, for example `https://emda-api.onrender.com` (no trailing slash).
- `EMDA_SESSION_SECRET`: exactly the same secret configured on Render.
- `NEXT_PUBLIC_SITE_URL`: the public Vercel domain, including `https://`.

Redeploy after setting environment variables. Studio credentials belong only in Render; do not add them to Vercel. If using a custom domain, set `NEXT_PUBLIC_SITE_URL` to that domain.

## Local development

Run the API from `backend/` with `npm start`, setting `EMDA_ADMIN_EMAIL`, `EMDA_ADMIN_PASSWORD`, and `EMDA_SESSION_SECRET`. In the Next.js app's local `.env.local`, set `BACKEND_API_URL=http://localhost:3001` and the same `EMDA_SESSION_SECRET`. The API listens on port `3001` locally (or the `PORT` provided by Render).
