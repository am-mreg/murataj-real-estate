from sqlalchemy import Column, Integer, String, Text
from app.db.base import Base

class Property(Base):
    __tablename__ = 'properties'

    id = Column(String(50), primary_key=True, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    title = Column(String(255), nullable=False)
    price = Column(Integer, nullable=False)
    location = Column(String(150), nullable=False)
    beds = Column(Integer, nullable=False)
    baths = Column(Integer, nullable=False)
    image = Column(String(1024), nullable=True)
    walkScore = Column(Integer, nullable=True)
    description = Column(Text, nullable=True)
    matterportId = Column(String(120), nullable=True)
