# Cakes & Coffee platform

Cakes & Coffee is a Sri Lankan cakes, coffee, desserts, and short-eats platform. The active production direction is split into three applications:

```text
backend/                 Express + MongoDB API (port 5050)
frontend/customerside/   Customer catalogue and order request site (port 5173)
frontend/ownerside/      Authenticated owner dashboard (port 5174)
```

The older `src/` Vite site and its local JSON API are preserved for feature review. They are not connected to the active MongoDB backend and have not been deleted.

## Requirements

- Node.js 20 or newer
- MongoDB
- A MongoDB URL for the application database

## Environment

Create `backend/.env` from `backend/.env.example` and set these values yourself:

```env
MONGODB_URL=
JWT_SECRET=
DATA_ENCRYPTION_KEY=
OWNER_USERNAME=
OWNER_PASSWORD=
CLIENT_URL=http://localhost:5173,http://localhost:5174
PORT=5050
PUBLIC_API_URL=http://localhost:5050
```

Generate secrets locally; never commit them:

```bash
openssl rand -hex 32
```

`DATA_ENCRYPTION_KEY` must remain unchanged after encrypted customer NIC data exists.

## Local development

Install dependencies and create the owner account:

```bash
cd backend
npm install
npm run create-owner
npm run dev
```

In separate terminals:

```bash
cd frontend/customerside
npm install
npm run dev
```

```bash
cd frontend/ownerside
npm install
npm run dev
```

Open:

```text
Customer site:    http://localhost:5173
Owner dashboard:  http://localhost:5174
API:              http://localhost:5050
Health check:     http://localhost:5050/api/health
```

There is no public owner registration endpoint.

## Active API

```text
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me

GET    /api/products
GET    /api/products/all          owner only
POST   /api/products              owner only
PUT    /api/products/:id          owner only
DELETE /api/products/:id          owner only; soft-deactivates the product

POST   /api/orders
GET    /api/orders                owner only
GET    /api/orders/summary        owner only
PATCH  /api/orders/:id/status     owner only

GET    /api/settings              owner only
PUT    /api/settings              owner only
```

Orders calculate prices from MongoDB, store item name/price snapshots, encrypt NIC values, reject unavailable products, and reject dates in the past.

## Tests

API integration tests use a separate database URL. Do not point `MONGODB_TEST_URL` at the production database.

Set the test environment in your shell, using a dedicated test database:

```bash
export MONGODB_TEST_URL='mongodb://127.0.0.1:27017/cakes_coffee_test'
export JWT_SECRET='test-only-secret'
export DATA_ENCRYPTION_KEY='test-only-encryption-key'
export CLIENT_URL='http://test.local'
cd backend
npm test
```

If `MONGODB_TEST_URL` is not set, the integration suite is skipped rather than risking the application database. The tests cover owner login, public products, owner authorization, and server-side order price/total snapshots.

## Legacy site feature comparison

The preserved older site in `src/` currently contains features that are not yet in the active customer site:

| Legacy feature | Current active status |
| --- | --- |
| About page | Not in `frontend/customerside` |
| Contact page | Not in `frontend/customerside` |
| Static menu page with categories | Active site has backend-driven catalogue, but not the legacy page structure |
| WhatsApp custom cake order form | Not in the active customer site; active site submits orders to the API |
| Sweet Dispatch posts | Not in the active MongoDB application |
| Seasonal snowfall and Avurudu effects | Owner dashboard has snowfall control; customer-site seasonal effects are not connected |
| Legacy `/dashboard` | Separate local JSON dashboard, not the authenticated owner dashboard |

The legacy site uses `/api/settings` and `/api/posts` middleware inside `vite.config.js` and stores data in `.coffee-site-data.json`. It must remain separate until a feature migration decision is made.

## Build commands

```bash
npm run build
npm --prefix frontend/customerside run build
npm --prefix frontend/ownerside run build
```

The root build is the preserved legacy site. The customer and owner builds are the active frontends.
