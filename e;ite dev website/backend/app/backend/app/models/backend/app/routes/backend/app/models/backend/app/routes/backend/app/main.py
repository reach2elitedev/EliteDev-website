from fastapi import FastAPI
from fastapi.middleware.cors import
CORSMiddleware
from app.database import Base, engine
from app.routes import contact
from app.routes import demo
from app.routes import project
from app.models.contact import Contact
from app.models.demo import DemoRequest
from app.models.project import
ProjectRequest
Base.metadata.create_all(bind=engine)
app = FastAPI(
title="EliteDev API",
version="1.0.0")
app.add_middleware(
CORSMiddleware,
allow_origins=[
"http://localhost:3000",
"http://localhost:5173"
],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"]
)
app.include_router(contact.router)
app.include_router(demo.router)
app.include_router(project.router)
@app.get("/")
def root():
return {
"message": "EliteDev Backend API
is running"
}
@app.get("/api/health")
def health():
return {
"status": "healthy"
}
