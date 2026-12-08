# NovaTech Gadgets & Accessories — Serverless

A fully serverless port of [`novatech`](https://github.com/TheRealDude002/novatech), built to run **entirely on Vercel** — one project, one deployment, no Render. The UI is byte-for-byte identical to the original; only the backend's runtime model changed.

> _Quality gadgets, smarter living._

---

## What changed vs. the original

The original `novatech` repo ships a Vite SPA (for Vercel) and an Express API (for Render) as two deployments. This repo merges them into one Vercel project:

- The Express app (`lib/app.js`, `lib/**`) now runs as a single catch-all serverless function (`api/[...path].js`) instead of a long-lived `node server.js` process.
- MongoDB connections are memoized across invocations (`lib/config/db.js`) instead of dialed once at startup.
- Image uploads (`lib/routes/upload.routes.js`) go to **Vercel Blob** instead of local disk — Vercel's functions can't persist files.
- `express-rate-limit` and `compression` were dropped — Vercel's edge/firewall cover both.
- Everything under `src/`, `index.html`, `public/`, `tailwind.config.js`, and `postcss.config.js` is an unmodified copy of the original frontend.

See the original repo's README for feature/API documentation — the API surface (`/api/*`, 58 endpoints) is unchanged.

## Local development

```bash
npm install
cp .env.example .env     # fill in MONGODB_URI, JWT_SECRET, BLOB_READ_WRITE_TOKEN
npm run seed              # seeds admin, customers, categories, products, banners, coupons
npm run dev                # vite :5173 (proxies /api) + express :5000
```

Seed creates an admin login: `admin@novatech.com` / `admin12345`.

## Deploying

1. Push to `main` on this repo (connected to Vercel).
2. In the Vercel project settings, set env vars: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`.
3. Connect a **Vercel Blob** store to the project (Storage tab) — this injects `BLOB_READ_WRITE_TOKEN` automatically.
4. Deploy. The frontend builds via `vite build`; `api/[...path].js` becomes the serverless API.

## Stack

**Frontend** — React 18, Vite, React Router, Tailwind CSS, Framer Motion, React Hook Form, React Icons, React Hot Toast, Axios. (Unchanged from the original.)

**Backend** — Express, MongoDB/Mongoose, JWT, bcryptjs, Multer + Vercel Blob, express-validator, Helmet, Morgan — running as a Vercel serverless function.
