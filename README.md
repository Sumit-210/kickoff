# Kickoff

Jobs and internships for Indian freshers. Modular monolith: Next.js frontend + Spring Boot backend + PostgreSQL.

## Run it (GitHub Codespaces, free tier)
1. On the repo page: **Code > Codespaces > Create codespace on main**. Wait for setup (installs Java 21, Node 22, starts Postgres).
2. Terminal 1: `cd backend && mvn spring-boot:run`
3. Terminal 2: `cd frontend && cp .env.example .env.local && npm run dev`
4. Open the forwarded port 3000. The page should show API: UP and Database: UP.

## Layout
- `backend/` Spring Boot 3.5, Java 21, Flyway migrations in `src/main/resources/db/migration`
- `frontend/` Next.js 15, TypeScript, Tailwind 3
- `docker-compose.yml` local PostgreSQL
- `.github/workflows/ci.yml` builds and tests on every push

## Status
Foundation scaffold (Phase 3, module 1). Written but NOT yet executed. See PROGRESS.md.
