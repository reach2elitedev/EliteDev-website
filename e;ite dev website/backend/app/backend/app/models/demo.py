from sqlalchemy import Column, Integer,
String, Text, DateTime
from sqlalchemy.sql import func
from app.database import Base
class DemoRequest(Base):
__tablename__ = "demo_requests"
id = Column(Integer,
primary_key=True, index=True)
name = Column(String(150),
nullable=False)
email = Column(String(255),
nullable=False)
company = Column(String(150))
phone = Column(String(50))
preferred_date = Column(String(50))
preferred_time = Column(String(50))
company_size = Column(String(100))
requirements = Column(Text)
status = Column(
String(50),
default="pending"
)
created_at = Column(
DateTime(timezone=True),
server_default=func.now()
)
Schema:
backend/app/schemas/demo.py
from pydantic import BaseModel, EmailStr
class DemoCreate(BaseModel):
name: str
email: EmailStr
company: str | None = None
phone: str | None = None
preferred_date: str | None = None
preferred_time: str | None = None
company_size: str | None = None
requirements: str | None = None
