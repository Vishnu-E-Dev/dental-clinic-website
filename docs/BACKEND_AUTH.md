# Admin authentication (JWT)

Phase 1 backend: **admin auth only** (no doctors CRUD).

## Architecture

- `backend/` — Express + MongoDB + JWT access/refresh tokens
- `frontend/` — Next.js BFF under `/api/auth/*` (refresh token HttpOnly cookie on the frontend origin)
- Access tokens live in **browser memory** only (Auth provider), sent as `Authorization: Bearer`.

## Setup

```bash
npm install
cp backend/.env.example backend/.env   # fill secrets (never commit .env)
cp frontend/.env.example frontend/.env.local
```

Generate JWT secrets (min 32 chars each) and set in `backend/.env`.

```bash
npm run create-admin
npm run dev:backend   # :5000
npm run dev           # :3000
```

## API (Express)

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/refresh` | Body refresh token |
| POST | `/api/auth/logout` | Bearer access |
| POST | `/api/auth/logout-all` | Bearer access |
| GET | `/api/auth/me` | Bearer access |
| PATCH | `/api/auth/change-password` | Bearer access |
| GET | `/api/health` | Public |

Responses: `{ success, data?, message?, errors? }`.

## Frontend BFF

Browser calls same-origin `/api/auth/*` with header `x-auth-client: dental-clinic-admin` and CSRF header on cookie-authenticated routes.

## Backup

Pre-rebuild snapshot: `backend/.archive-pre-jwt-rebuild-*`.

## Next phase

Doctors CRUD will mount behind `authenticateAdmin` + `authorizeRoles("super_admin", "admin")`.