# Shopping Cart TR

Full-stack shopping cart application with authentication, authorization, checkout, and order history.

## Live Application

- Frontend: `https://shopping-cart-tr.vercel.app`
- Backend API: `https://shopping-cart-tr.onrender.com`

## Features

- User registration and login with JWT auth (httpOnly cookie)
- Role-based authorization (`admin` for protected product write actions)
- Product listing/details and cart management
- Checkout flow (COD)
- Order placement and order success page
- My Orders page for authenticated users

## Tech Stack

- Frontend: React, Vite, Redux Toolkit, React Router
- Backend: Node.js, Express, Mongoose, JWT, bcrypt
- Database: MongoDB Atlas
- Hosting:
  - Frontend: Vercel
  - Backend: Render

## Project Structure

- `src/` - frontend app
- `server/` - Express API and MongoDB models/routes/controllers
- `DEPLOY.md` - deployment setup guide

## Environment Variables

### Frontend (`.env`)

```env
VITE_SERVER_URL=https://shopping-cart-tr.onrender.com
```

### Backend (`server/.env`)

```env
MONGO_URI=<mongodb-atlas-uri>
JWT_SECRET=<long-random-secret>
STRIPE_KEY=<stripe-key-or-placeholder>
ORIGIN=https://shopping-cart-tr.vercel.app
PORT=3000
NODE_ENV=production
```

## Local Development

### 1) Install dependencies

- Root:
  - `npm install`
- Backend:
  - `cd server && npm install`

### 2) Run both frontend and backend

From project root:

```bash
npm run dev
```

- Frontend runs on `http://localhost:5173`
- Backend runs on `http://localhost:3000`

## API Endpoints (Core)

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/user`
- `GET /api/auth/logout`

### Orders

- `POST /api/orders/preview`
- `POST /api/orders/cod`
- `GET /api/orders/my`

### Products

- `GET /api/products/list`
- `GET /api/products/:id`
- Protected write routes for admin:
  - `POST /api/products`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`

## Notes

- Auth uses cookies, so frontend requests must include credentials where needed.
- Ensure backend `ORIGIN` matches deployed frontend domain.
- For deployment details, follow `DEPLOY.md`.