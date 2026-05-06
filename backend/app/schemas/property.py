from pydantic import BaseModel
from typing import Optional

class PropertyOut(BaseModel):
    id: str
    slug: str
    title: str
    price: int
    location: str
    beds: int
    baths: int
    image: Optional[str]
    walkScore: Optional[int]
    description: Optional[str]
    matterportId: Optional[str]

    class Config:
        orm_mode = True
