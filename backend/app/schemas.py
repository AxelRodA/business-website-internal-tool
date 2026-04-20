from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models import LeadStatus


class LeadCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: str | None = Field(default=None, max_length=160)
    phone: str | None = Field(default=None, max_length=40)
    service: str = Field(min_length=2, max_length=120)
    message: str = Field(min_length=10, max_length=2000)


class LeadUpdate(BaseModel):
    status: LeadStatus | None = None
    notes: str | None = Field(default=None, max_length=4000)


class LeadRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    company: str | None
    phone: str | None
    service: str
    message: str
    status: LeadStatus
    notes: str
    created_at: datetime
    updated_at: datetime


class LeadList(BaseModel):
    items: list[LeadRead]
    total: int
