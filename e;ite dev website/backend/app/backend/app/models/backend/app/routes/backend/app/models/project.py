from sqlalchemy import Column, Integer,
String, Text, DateTime
from sqlalchemy.sql import func
from app.database import Base
class ProjectRequest(Base):
__tablename__ = "project_requests"
id = Column(Integer,
primary_key=True, index=True)
name = Column(String(150),
nullable=False)
email = Column(String(255),
nullable=False)
company = Column(String(150))
project_title = Column(String(250),
nullable=False)
project_type = Column(String(100))
description = Column(Text,
nullable=False)
budget = Column(String(100))
timeline = Column(String(100))
attachment_path =
Column(String(500))
status = Column(
String(50),
default="new"
)
created_at = Column(
DateTime(timezone=True),
server_default=func.now()
)
