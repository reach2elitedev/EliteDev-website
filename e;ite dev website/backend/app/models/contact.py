from sqlalchemy import Column, Integer,
String, Text, DateTime
from sqlalchemy.sql import func
from app.database import Base
class Contact(Base):
__tablename__ = "contacts"
id = Column(Integer,
primary_key=True, index=True)
name = Column(String(150),
nullable=False)
email = Column(String(255),
nullable=False)
phone = Column(String(50))
company = Column(String(150))
message = Column(Text,
nullable=False)
created_at = Column(
DateTime(timezone=True),
server_default=func.now()
)
Then:
backend/app/schemas/contact.py
from pydantic import BaseModel, EmailStr
class ContactCreate(BaseModel):
name: str
email: EmailStr
phone: str | None = None
company: str | None = None
message: str
And:
backend/app/routes/contact.py
from fastapi import APIRouter, Depends from sqlalchemy.orm import Session
from app.database import get_db
from app.models.contact import Contact
from app.schemas.contact import
ContactCreate
router = APIRouter(
prefix="/api/contact",
tags=["Contact"]
)
@router.post("/")
def create_contact(
data: ContactCreate,
db: Session = Depends(get_db)
):
contact = Contact(
name=data.name,
email=data.email,
phone=data.phone,
company=data.company,
message=data.message
)
db.add(contact)
db.commit()
db.refresh(contact)
return {
"success": True,
"message": "Your message has
been received.",
"id": contact.id
}
