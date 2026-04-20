import os

from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.database import get_db, init_db
from app.models import LeadStatus
from app.schemas import LeadCreate, LeadList, LeadRead, LeadUpdate
from app.services import create_lead, get_lead, list_leads, update_lead

app = FastAPI(
    title="Business Website / Internal Tool API",
    description="Lead capture and internal workflow API for a small B2B services company.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv(
            "BACKEND_CORS_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173",
        ).split(",")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/leads", response_model=LeadRead, status_code=status.HTTP_201_CREATED)
def submit_lead(lead_in: LeadCreate, db: Session = Depends(get_db)) -> LeadRead:
    return create_lead(db, lead_in)


@app.get("/api/leads", response_model=LeadList)
def read_leads(
    db: Session = Depends(get_db),
    status_filter: LeadStatus | None = Query(default=None, alias="status"),
    search: str | None = Query(default=None, min_length=1, max_length=120),
    limit: int = Query(default=100, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
) -> LeadList:
    items, total = list_leads(
        db,
        status=status_filter,
        search=search,
        limit=limit,
        offset=offset,
    )
    return LeadList(items=items, total=total)


@app.get("/api/leads/{lead_id}", response_model=LeadRead)
def read_lead(lead_id: int, db: Session = Depends(get_db)) -> LeadRead:
    lead = get_lead(db, lead_id)
    if lead is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found")
    return lead


@app.patch("/api/leads/{lead_id}", response_model=LeadRead)
def patch_lead(lead_id: int, lead_in: LeadUpdate, db: Session = Depends(get_db)) -> LeadRead:
    lead = get_lead(db, lead_id)
    if lead is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lead not found")
    return update_lead(db, lead, lead_in)
