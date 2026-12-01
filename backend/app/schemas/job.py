
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class JobCreate(BaseModel):
    title: str
    company: str

    location: str | None = None
    mode: str | None = None
    experience: str | None = None
    salary: str | None = None

    skills: list[str] = []

    source: str
    url: str

    published_at: datetime | None = None


class JobResponse(JobCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
