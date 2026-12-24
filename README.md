# ISMARTU

This repository is organized into separate `frontend` and `backend` applications.

## Structure

- `frontend/` — React + Vite + Tailwind CSS web application
- `backend/` — Node.js + Express REST API (`/api/health`, `/api/products`, `/api/inquiries`)

## Running Locally

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:5000` by default (see `backend/.env.example`).

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:5000`.
