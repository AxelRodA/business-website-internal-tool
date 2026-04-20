from sqlalchemy import Select, func, or_, select
from sqlalchemy.orm import Session

from app.models import Lead, LeadStatus
from app.schemas import LeadCreate, LeadUpdate


def create_lead(db: Session, lead_in: LeadCreate) -> Lead:
    lead = Lead(**lead_in.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead


def _filtered_query(status: LeadStatus | None = None, search: str | None = None) -> Select[tuple[Lead]]:
    query = select(Lead)
    if status:
        query = query.where(Lead.status == status)
    if search:
        term = f"%{search.strip()}%"
        query = query.where(
            or_(
                Lead.name.ilike(term),
                Lead.email.ilike(term),
                Lead.company.ilike(term),
                Lead.service.ilike(term),
                Lead.message.ilike(term),
            )
        )
    return query


def list_leads(
    db: Session,
    status: LeadStatus | None = None,
    search: str | None = None,
    limit: int = 100,
    offset: int = 0,
) -> tuple[list[Lead], int]:
    query = _filtered_query(status=status, search=search)
    total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
    items = db.scalars(query.order_by(Lead.created_at.desc()).limit(limit).offset(offset)).all()
    return list(items), total


def get_lead(db: Session, lead_id: int) -> Lead | None:
    return db.get(Lead, lead_id)


def update_lead(db: Session, lead: Lead, lead_in: LeadUpdate) -> Lead:
    update_data = lead_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(lead, field, value)
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead
