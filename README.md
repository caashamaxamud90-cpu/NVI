# NVI — Premium E-Commerce Platform

NVI is a complete, production-ready e-commerce website built with React, Node.js, Express, and MongoDB. It includes a customer storefront, JWT authentication, cart/wishlist/checkout, mobile money payment verification, and a full admin dashboard with analytics.

## Tech Stack

**Frontend:** React.js, JavaScript (ES6+), Tailwind CSS, React Router, Axios, Lucide React, Recharts  
**Backend:** Node.js, Express.js, JWT, bcrypt.js, Multer, Express Validator, Cloudinary (optional)  
**Database:** MongoDB + Mongoose

## Project Structure

```
NVI/
  frontend/     # React + Vite storefront & admin UI
  backend/      # Express REST API
  README.md
  .env.example
  .gitignore
```

## Prerequisites

- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas URI)
- npm

## Installation

```bash
# Backend
cd backend
cp .env.example .env   # or use the included .env for local demo
npm install

# Frontend
cd ../frontend
npm install
```

## Environment Variables

See `backend/.env.example` and root `.env.example`.

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing JWT tokens |
| `JWT_EXPIRE` | Token expiry (e. for `7d`) |
| `CLIENT_URL` | Frontend origin for CORS |
| `USE_CLOUDINARY` | `true` to upload images to Cloudinary |
| `CLOUDINARY_*` | Cloudinary credentials |
| `EVC_PLUS_NUMBER` / `ZAAD_NUMBER` / `SAHAL_NUMBER` / `EDAHAB_NUMBER` | Merchant numbers shown at checkout |
| `PAYMENT_ACCOUNT_NAME` | Display name for mobile money |

Frontend:

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | API base URL (`http://localhost:5000/api`) |

## MongoDB Setup

NVI requires a running MongoDB instance.

### Option A — MongoDB Atlas (recommended if you do not have local MongoDB)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user and allow network access
3. Copy the connection string into `backend/.env`:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER/nvi_ecommerce
```

### Option B — Local MongoDB on Windows

1. Install MongoDB Community from https://www.mongodb.com/try/download/community
2. Start the MongoDB service (or run `mongod`)
3. Keep the default URI in `backend/.env`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/nvi_ecommerce
```

### Seed sample data

```bash
cd backend
npm run seed
```

Seed creates categories, 12 products, coupons (`NVI10`, `WELCOME20`), settings, and demo users.

## Run the Application

```bash
# Terminal 1 — API
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

- Storefront: http://localhost:5173  
- API health: http://localhost:5000/api/health  

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@nvi.shop` | `admin123` |
| Customer | `customer@nvi.shop` | `customer123` |

Admin dashboard: http://localhost:5173/admin

## Features

### Customer
- Home, Shop, Categories, Search, Product details
- Filters, sorting, related & recently viewed products
- Cart (persisted for logged-in users), wishlist
- Checkout with COD + EVC Plus / ZAAD / Sahal / eDahab instructions
- Coupons, reviews & ratings
- Profile, orders, order tracking
- About, Contact, FAQ, Privacy, Terms

### Admin
- Dashboard stats + sales charts
- Products (create/edit/delete + image upload)
- Categories, orders (status updates), customers
- Payment verification for mobile money
- Reviews, coupons, reports, website settings

## Payment Notes

Mobile money flows show configurable merchant numbers and collect transaction references. Admins verify payments in the dashboard. Online gateway is prepared as a configurable method — do not enable live provider APIs without official credentials.

## API Overview

| Prefix | Purpose |
|--------|---------|
| `/api/auth` | Register, login, profile |
| `/api/products` | Catalog + admin CRUD |
| `/api/categories` | Categories |
| `/api/cart` | Cart (auth) |
| `/api/wishlist` | Wishlist (auth) |
| `/api/orders` | Place/list/track orders |
| `/api/reviews` | Reviews |
| `/api/coupons` | Validate + admin manage |
| `/api/payments` | Methods + admin verify |
| `/api/users` | Admin customers |
| `/api/admin` | Stats & settings |
| `/api/analytics` | Sales analytics |

Example:

```http
POST /api/auth/login
Content-Type: application/json

{ "email": "customer@nvi.shop", "password": "customer123" }
```

```http
GET /api/products?search=watch&sort=price_asc&page=1
Authorization: Bearer <token>   # optional for public catalog
```

## Image Uploads

By default images are stored in `backend/uploads` and served at `/uploads/...`. Set `USE_CLOUDINARY=true` and Cloudinary credentials to use Cloudinary instead.

## Scripts

**Backend**
- `npm run dev` — Nodemon API server
- `npm start` — Production start
- `npm run seed` — Seed database

**Frontend**
- `npm run dev` — Vite dev server
- `npm run build` — Production build
- `npm run preview` — Preview build

## License

Proprietary — built for the NVI project.
