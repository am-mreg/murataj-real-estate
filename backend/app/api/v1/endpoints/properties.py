from fastapi import APIRouter, Depends, HTTPException
from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.property import PropertyOut
from app.db.session import get_db
from app.models.property import Property

router = APIRouter()

@router.get("/featured", response_model=List[PropertyOut])
async def get_featured(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Property).limit(10))
    return result.scalars().all()

@router.get("/slug/{slug}", response_model=PropertyOut)
async def get_by_slug(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Property).where(Property.slug == slug))
    property_item = result.scalars().first()
    if not property_item:
        raise HTTPException(status_code=404, detail="Property not found")
    return property_item
