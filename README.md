# Business Website / Internal Tool

A production-ready portfolio project that combines a polished business-facing website with a lightweight internal lead management dashboard.

The demo is framed as **Northstar Operations Group**, a believable B2B operations and IT support firm that helps service businesses replace scattered spreadsheets, inbox follow-ups, and unclear request handoffs with practical digital workflows.

## What This Demonstrates

- Responsive business website delivery
- Lead capture and request intake
- Frontend and backend integration
- CRUD-style internal workflows
- Search, filtering, detail review, status updates, and internal notes
- A realistic small-business system that can run locally with low-cost deployment options

## User Roles And Flows

**Public visitor**

1. Browses the Home, Services, About, and Contact sections.
2. Reviews business-focused service copy and calls to action.
3. Submits a contact/request form.
4. The request is validated and stored in SQLite through the FastAPI backend.

**Internal admin**

1. Opens the lead operations dashboard from the public site.
2. Reviews submitted leads in a clean list view.
3. Searches by name, company, email, service, or message.
4. Filters by status: `new`, `contacted`, `qualified`, or `closed`.
5. Opens a lead detail view.
6. Updates the status and internal notes.

## Tech Stack

**Frontend**

- React
- Vite
- TypeScript
- Tailwind CSS
- Lucide React icons

**Backend**

- FastAPI
- SQLAlchemy
- Pydantic validation
- SQLite
- Uvicorn

## Project Structure

```text
business-website-internal-tool/
  backend/
    app/
      database.py
      main.py
      models.py
      schemas.py
      services.py
    seed.py
    requirements.txt
  frontend/
    src/
      components/
      api.ts
      App.tsx
      data.ts
      main.tsx
      styles.css
      types.ts
    package.json
  README.md
```

## Local Setup

### 1. Backend

From the project root:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python seed.py
uvicorn app.main:app --reload
```

The API runs at:

```text
http://localhost:8000
```

Useful backend URLs:

- `GET http://localhost:8000/health`
- `GET http://localhost:8000/docs`
- `GET http://localhost:8000/api/leads`

### 2. Frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Environment Variables

Backend defaults are intentionally simple for local development:

```text
DATABASE_URL=sqlite:///./app.db
BACKEND_CORS_ORIGINS=http://localhost:5173
```

Frontend:

```text
VITE_API_BASE_URL=http://localhost:8000
```

Example files are included:

- `backend/.env.example`
- `frontend/.env.example`

## Database Init And Seed

The SQLite database is created automatically when FastAPI starts.

To add realistic sample leads:

```bash
cd backend
python seed.py
```

The seed script only inserts sample records when the database is empty.

## API Overview

```text
POST   /api/leads
GET    /api/leads
GET    /api/leads/{lead_id}
PATCH  /api/leads/{lead_id}
```

Supported lead statuses:

- `new`
- `contacted`
- `qualified`
- `closed`

Filtering examples:

```text
GET /api/leads?status=new
GET /api/leads?search=workflow
GET /api/leads?status=qualified&search=portal
```

## Production Notes

This project is designed to stay simple and low-cost:

- Build the frontend with `npm run build` and host the static files on Netlify, Vercel, Cloudflare Pages, or a small VPS.
- Run the FastAPI app with Uvicorn or Gunicorn/Uvicorn workers on a small VPS, Render, Railway, Fly.io, or similar.
- SQLite is appropriate for a portfolio demo, prototypes, and small internal tools. For higher concurrency or multi-instance deployments, move the same schema concepts to PostgreSQL.
- Set `VITE_API_BASE_URL` to the production API URL before building the frontend.
- Restrict CORS origins in the backend for the deployed frontend domain.

## Business Framing

**Problem**

Small service businesses often have decent customer demand but weak operational follow-through. Leads arrive through email, phone, forms, spreadsheets, and personal inboxes. Status is unclear, notes are inconsistent, and owners have limited visibility.

**Solution**

This project pairs a professional marketing website with a practical internal workflow tool. Public visitors can submit structured requests, and the internal team can manage those requests from first response through qualification and closure.

**Result**

The business gets a stronger web presence and a simple operational dashboard that supports real work: lead capture, follow-up discipline, internal notes, and pipeline visibility.

## Portfolio Positioning

Use this project to demonstrate services such as:

- Business websites
- Internal tools
- Operational dashboards
- Lead capture systems
- Lightweight CRM workflows
- Small custom web systems

The project is intentionally believable, maintainable, and easy to run locally, while still presenting like a real client-ready solution.
