# Deployment Guide (Vercel + Render + MongoDB Atlas)

This project has:
- Frontend: React + Vite (root)
- Backend: Express API (`server/`)

Recommended production stack:
- Frontend -> Vercel
- Backend -> Render Web Service
- Database -> MongoDB Atlas

## 1) Create MongoDB Atlas DB

1. Create a free cluster on MongoDB Atlas.
2. Create DB user + password.
3. In Network Access, allow your Render service IPs (or `0.0.0.0/0` during setup).
4. Copy connection string and set it as `MONGO_URI` in Render.

## 2) Deploy Backend on Render

Create a **Web Service** from your GitHub repo:

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`

Environment variables:
- `MONGO_URI=<atlas connection string>`
- `JWT_SECRET=<long random secret>`
- `STRIPE_KEY=<your key or placeholder>`
- `ORIGIN=https://<your-frontend-domain>`
- `NODE_ENV=production`

After deploy, copy backend URL, e.g.:
`https://tillu-api.onrender.com`

Test:
- `https://tillu-api.onrender.com/api/health` should return success

## 3) Deploy Frontend on Vercel

Import same repo in Vercel:

- Root Directory: `.`
- Framework: Vite

Environment variable:
- `VITE_SERVER_URL=https://<your-render-backend-domain>`

Then deploy.

## 4) Update Backend CORS Origin

Back in Render, update `ORIGIN` to your final Vercel URL:
- `ORIGIN=https://<your-app>.vercel.app`

If you also want local dev to keep working from same deployed backend:
- `ORIGIN=http://localhost:5173,https://<your-app>.vercel.app`

Redeploy backend after env changes.

## 5) Production Checklist

- Use HTTPS domains for frontend/backend.
- Never commit `.env` files.
- Confirm auth flow works:
  - register/login
  - place order
  - my orders
- Confirm cookie-based auth in browser with `credentials: 'include'`.

