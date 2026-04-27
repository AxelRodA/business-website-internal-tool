# Business Website / Internal Tool

A portfolio-ready full-stack project that combines a polished B2B marketing website with a lightweight internal lead operations dashboard.

This demo is framed as **Northstar Operations Group**, a believable service company that helps growing operations teams improve IT support, workflow intake, and internal visibility without buying an oversized enterprise platform.

## Overview

This project is designed to showcase the kind of work that sells well on GitHub, Upwork, and a personal portfolio:

- professional business website delivery
- internal tool and dashboard development
- frontend and backend integration
- practical CRUD workflows
- realistic lead capture and follow-up management
- strong presentation for small-business custom software services

## Business Framing

Northstar Operations Group serves small and mid-sized service businesses that are dealing with scattered leads, inconsistent follow-up, and weak internal visibility. The public website is built to convert serious inquiries, while the internal dashboard helps the team track and qualify those requests in one place.

This makes the project feel like a real small-business solution instead of a generic demo app.

## Problem / Solution / Result

### Problem

Small service businesses often have enough inbound demand to stay busy, but not enough internal structure to manage that demand cleanly. New requests arrive through forms, inboxes, and calls. Follow-up ownership is unclear. Status lives in memory or in spreadsheets. Leaders cannot quickly see what is new, contacted, qualified, or closed.

### Solution

This project pairs:

- a responsive public-facing website with business-focused messaging and strong CTA sections
- a validated contact/request form connected to a FastAPI backend
- a SQLite-backed lead store for simple local setup
- a clean internal dashboard for reviewing leads, filtering by status, searching by text, and updating notes

### Result

The final product demonstrates a complete small-business workflow:

1. A visitor lands on a professional website.
2. They submit a structured request.
3. The request is stored through the backend API.
4. The internal team reviews it in an admin dashboard.
5. Status and notes are updated as the lead moves through the pipeline.

That is exactly the kind of practical, believable use case that helps position custom web services for client work.

## Screenshots

These are clean placeholder references for the repo. Replace them later with real captured screenshots from the running app.

### Public Homepage

![Public homepage placeholder](docs/screenshots/public-home-placeholder.svg)

### Contact / Lead Capture Flow

![Contact form placeholder](docs/screenshots/contact-flow-placeholder.svg)

### Internal Admin Dashboard

![Admin dashboard placeholder](docs/screenshots/admin-dashboard-placeholder.svg)

## What This Demonstrates

- Responsive business website design
- Strong CTA placement and conversion-oriented page structure
- Practical internal tooling for day-to-day operations
- Reusable frontend components
- Frontend and backend integration
- Form validation on both client and server
- Search and filtering workflows
- Maintainable full-stack architecture with simple local setup

## User Roles And Flows

### Public visitor

1. Browses the Home, Services, About, and Contact sections.
2. Reviews realistic service positioning and trust-building content.
3. Submits a request through the lead capture form.
4. Receives a success state after the request is validated and stored.

### Internal admin

1. Opens the lead operations dashboard.
2. Reviews incoming requests in a clean list view.
3. Searches by name, company, email, service, or request text.
4. Filters by status: `new`, `contacted`, `qualified`, `closed`.
5. Opens a detail view for a specific lead.
6. Updates the lead status and adds internal notes.

## Feature Summary

### Public website

- Home section with strong business headline and CTA
- Services section with realistic service offerings
- About/process section with operational framing
- Contact section with validated request form
- Responsive layout with modern business styling

### Internal tool

- Lead list view
- Search
- Status filtering
- Detail view
- Status update
- Internal notes editing
- Empty, loading, and error states

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Lucide React

### Backend

- FastAPI
- SQLAlchemy
- Pydantic
- SQLite
- Uvicorn

## Architecture

```text
frontend
  -> contact form submits to FastAPI
  -> admin dashboard reads and updates leads

FastAPI
  -> validates inbound request data
  -> persists leads to SQLite
  -> exposes list, detail, create, and update routes

SQLite
  -> stores lead records, statuses, timestamps, and internal notes
```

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
  docs/
    screenshots/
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

## Realistic Sample Data

The repo includes seeded sample leads for believable businesses such as:

- Harborline Parts Co.
- Northbay Fabrication
- Ledgerfield Advisors

Sample requests include:

- managed IT support for a 35-person team
- workflow automation for quote request handling
- secure client portal evaluation

This helps the dashboard feel credible immediately after setup.

To seed the demo records:

```bash
cd backend
python seed.py
```

The seed script only inserts data when the database is empty.

## API Overview

```text
POST   /api/leads
GET    /api/leads
GET    /api/leads/{lead_id}
PATCH  /api/leads/{lead_id}
```

Supported statuses:

- `new`
- `contacted`
- `qualified`
- `closed`

Filter examples:

```text
GET /api/leads?status=new
GET /api/leads?search=workflow
GET /api/leads?status=qualified&search=portal
```

## Local Setup

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python seed.py
uvicorn app.main:app --reload
```

Default backend URL:

```text
http://localhost:8000
```

Useful endpoints:

- `GET /health`
- `GET /docs`
- `GET /api/leads`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Default frontend URL:

```text
http://localhost:5173
```

## Environment Variables

Backend:

```text
DATABASE_URL=sqlite:///./app.db
BACKEND_CORS_ORIGINS=http://localhost:5173
```

Frontend:

```text
VITE_API_BASE_URL=http://localhost:8000
```

Example files:

- `backend/.env.example`
- `frontend/.env.example`

## Deployment Notes

This stack is intentionally simple and low-cost:

- host the frontend on Vercel, Netlify, Cloudflare Pages, or a small VPS
- run the FastAPI app on Render, Railway, Fly.io, or a VPS
- keep SQLite for demos and lightweight internal use
- migrate to PostgreSQL later if multi-user concurrency grows

This keeps the project credible for real-world small-business work without adding unnecessary infrastructure complexity.

## Why This Works In A Portfolio

This project is strong portfolio material because it shows both sides of client-facing web work:

- visual polish on the public site
- practical internal workflow value
- believable business context
- clear operational use case
- maintainable implementation choices

It positions well for service offers such as:

- business websites
- internal tools
- lead capture systems
- operational dashboards
- lightweight CRM-style workflows
- custom web systems for small businesses

## Suggested Next Portfolio Upgrade

To push this even further for case-study use, the next best additions would be:

- real app screenshots replacing the placeholders
- a short live demo link
- a short Loom walkthrough
- optional auth around the admin view
- deployment to a public URL
