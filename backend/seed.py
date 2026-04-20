from app.database import SessionLocal, init_db
from app.models import Lead, LeadStatus


SEED_LEADS = [
    {
        "name": "Maya Chen",
        "email": "maya.chen@harborlineparts.com",
        "company": "Harborline Parts Co.",
        "phone": "(555) 018-4412",
        "service": "Managed IT support",
        "message": "We need help stabilizing office support, onboarding laptops, and documenting recurring tickets for a 35-person operations team.",
        "status": LeadStatus.NEW,
        "notes": "Good fit for managed support retainer. Ask about current ticket volume.",
    },
    {
        "name": "Luis Romero",
        "email": "luis@northbayfabrication.com",
        "company": "Northbay Fabrication",
        "phone": "(555) 014-9280",
        "service": "Workflow automation",
        "message": "Our quote requests are tracked in spreadsheets and emails. We want a cleaner intake workflow and follow-up dashboard.",
        "status": LeadStatus.CONTACTED,
        "notes": "Discovery call scheduled. Bring example dashboard screens.",
    },
    {
        "name": "Priya Patel",
        "email": "priya.patel@ledgerfield.com",
        "company": "Ledgerfield Advisors",
        "phone": "(555) 010-3347",
        "service": "Secure client portal",
        "message": "We are evaluating a lightweight portal for client document intake and status updates without adopting a large enterprise platform.",
        "status": LeadStatus.QUALIFIED,
        "notes": "Budget confirmed. Needs phased proposal.",
    },
]


def seed() -> None:
    init_db()
    db = SessionLocal()
    try:
        if db.query(Lead).count() > 0:
            print("Database already has leads; skipping seed.")
            return
        for item in SEED_LEADS:
            db.add(Lead(**item))
        db.commit()
        print("Seeded sample leads.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
