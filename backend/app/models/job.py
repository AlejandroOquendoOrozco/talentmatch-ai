
from sqlalchemy import Column, Integer, String, DateTime, JSON
from sqlalchemy.sql import func

from app.database.connection import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(150), nullable=False)
    company = Column(String(150), nullable=False)
    
    location = Column(String(150), nullable=True)
    mode = Column(String(50), nullable=True)
    experience = Column(String(100), nullable=True)
    salary = Column(String(100), nullable=True)
    skills = Column(JSON, nullable=False, default=list)
    source = Column(String(100), nullable=False)
    url = Column(String(500), nullable=False, unique=True)

    published_at = Column(DateTime(timezone=True), nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
