# Raven Technologies — React + Express + PostgreSQL

A full-stack business website and project-enquiry management system.

## Stack
- Frontend: React 18, Vite, React Router, Lucide icons
- Backend: Node.js, Express REST API
- Database: PostgreSQL (`pg` driver)
- Security: Helmet, CORS allowlist, rate limiting, Zod validation, bcrypt password hashing, JWT admin authentication, parameterized SQL

> This is not technically MERN: MERN uses MongoDB. This project uses PostgreSQL as requested.

## Requirements
- Node.js 20 LTS or newer
- PostgreSQL 14 or newer
- npm


## Quick start with Docker (frontend + API + PostgreSQL)

Requirements: Docker Desktop with Docker Compose. From the project root:

```bash
docker compose up --build -d
```

This starts PostgreSQL on port 5432, the Express API on port 5000, and the React/Vite site on port 5173. The database schema is initialized automatically the first time the PostgreSQL volume is created. Open `http://localhost:5173`. Check API/database health at `http://localhost:5000/api/health`.

Create or reset the administrator account (replace the sample email and password):

```bash
docker compose exec api npm run create-admin -- admin@example.com "Use-A-Unique-Password-12!" "Raven Admin"
```

Then sign in at `http://localhost:5173/admin/login`. To stop the services, run `docker compose down`. To also erase the local database volume and all saved enquiries, run `docker compose down -v` (destructive). Change `POSTGRES_PASSWORD` and `JWT_SECRET` in your shell environment or a root `.env` file before any shared or production use. The defaults are for local development only.

### Local run without Docker

1. Install PostgreSQL and create `raven_technologies`.
2. Run `database/schema.sql` against that database.
3. Copy `server/.env.example` to `server/.env` and set `DATABASE_URL` and a unique `JWT_SECRET`.
4. In `server/`, run `npm install`, create the admin using the command above (without `docker compose exec api`), then `npm run dev`.
5. In `client/`, run `npm install`, copy `.env.example` to `.env`, then `npm run dev`.
6. The API runs the project migration at startup. To apply it separately, run `npm run migrate` from `server/`.

## 1. Create database
In psql or pgAdmin, create a database named `raven_technologies`, then run `database/schema.sql` against it.

```sql
CREATE DATABASE raven_technologies;
```

## 2. Configure backend
```bash
cd server
cp .env.example .env
```
Set `DATABASE_URL`, `JWT_SECRET` (a long random secret), `CLIENT_URL`, and `PORT` in `server/.env`.

Install and create an admin:
```bash
npm install
npm run create-admin -- admin@yourdomain.com "Use-A-Long-Unique-Password!" "Raven Admin"
npm run dev
```

## 3. Configure frontend
In another terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open http://localhost:5173. API default: http://localhost:5000/api.

## 4. Main routes
- `/` Home
- `/services` Services
- `/about` About
- `/contact` Enquiry form
- `/projects` Public project archive (loaded from PostgreSQL)
- `/projects/:slug` Project details
- `/admin/login` Admin login
- `/admin` Protected enquiry dashboard
- `/admin/projects` Protected project manager

## Enquiry form fields
Name, email, phone, company, service, budget, timeline and project message. Validated in browser and server. Submissions are stored in PostgreSQL.

## Admin features
- JWT-protected login
- View latest 500 enquiries
- Change status: new, contacted, in_progress, closed, spam
- Delete enquiry
- Add, edit, publish, hide, and delete project records

Project examples are seeded by the idempotent API migration. Manage their descriptions, category filters, ordering, and demo-concept labels from `/admin/projects`.

## Production checklist
1. Deploy frontend and API over HTTPS.
2. Set production `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV=production`.
3. Use a managed PostgreSQL database and restrict network access.
4. Configure CORS to the exact frontend origin.
5. Never commit `.env` files. Rotate secrets if exposed.
6. Add database backups, monitoring and an email provider if notifications are needed.
7. Consider secure httpOnly cookie auth + CSRF protection for a public production deployment; this starter stores JWT in localStorage and is best treated as a development foundation.
8. Replace sample company details and add verified portfolio case studies. Do not present concept work as completed client work.

## Notes
- Contact form is connected to the API and PostgreSQL once configured.
- No live server, database, email sender, domain, or hosting account is included.
- Fonts are loaded from Google Fonts; replace with locally hosted licensed fonts if fully offline operation is required.
