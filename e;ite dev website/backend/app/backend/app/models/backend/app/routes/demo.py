from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.demo import DemoRequest
from app.schemas.demo import DemoCreate
router = APIRouter(
prefix="/api/demo",
tags=["Demo"]
)
@router.post("/")
def book_demo(
data: DemoCreate,
db: Session = Depends(get_db)
):
demo = DemoRequest(
name=data.name,
email=data.email,
company=data.company,
phone=data.phone,
preferred_date=data.preferred_
date,
preferred_time=data.preferred_
time,
company_size=data.company_size,
requirements=data.requirements
)
db.add(demo)
db.commit()
db.refresh(demo)
return {
"success": True,
"message": "Demo request
submitted successfully.",
"id": demo.id
}
