# DentalCare Clinic

Monorepo with a separate **frontend** (Next.js) and **backend** (Node.js + Express + MongoDB).

## Structure

```text
frontend/   # Next.js website + admin console (port 3000)
backend/    # Doctors REST API (port 5000)
docs/       # Shared documentation
```

## Quick start

```bash
npm install

# Terminal 1 — frontend
npm run dev

# Terminal 2 — backend (optional; uses MongoDB)
cp backend/.env.example backend/.env
npm run dev:backend
```

Frontend env: copy `frontend/.env.example` to `frontend/.env.local`.

See `frontend/README.md` for UI scripts and `docs/DOCTORS_API.md` for the API.

## Root scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start frontend (webpack dev server) |
| `npm run dev:backend` | Start Express API |
| `npm run build` | Production build (frontend) |
| `npm run create-admin` | Create first MongoDB administrator (CLI) |