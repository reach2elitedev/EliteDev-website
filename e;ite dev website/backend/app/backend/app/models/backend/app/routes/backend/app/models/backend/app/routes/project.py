import os
import uuid
from fastapi import APIRouter, Depends,
File, Form, UploadFile
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.project import
ProjectRequest
router = APIRouter(prefix="/api/projects",
tags=["Projects"]
)
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
@router.post("/")
async def submit_project(
name: str = Form(...),
email: str = Form(...),
company: str = Form(""),
project_title: str = Form(...),
project_type: str = Form(""),
description: str = Form(...),
budget: str = Form(""),
timeline: str = Form(""),
attachment: UploadFile | None =
File(None),
db: Session = Depends(get_db)
):
attachment_path = None
if attachment:
extension = os.path.splitext(
attachment.filename
)[1]
filename = f"{uuid.uuid4()}
{extension}"
filepath = os.path.join(
UPLOAD_DIR,
filename
)
contents = await
attachment.read()
with open(filepath, "wb") as
file:
file.write(contents)
attachment_path = filepath
project = ProjectRequest(
name=name,
email=email,
company=company,
project_title=project_title,
project_type=project_type,
description=description,
budget=budget,
timeline=timeline,
attachment_path=attachment_path
)
db.add(project)
db.commit()
db.refresh(project)
return {
"success": True,
"message": "Project submitted
successfully.","project_id": project.id
}
