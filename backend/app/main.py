from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints import properties, geo
from app.core.config import settings
from app.db.base import Base
from app.db.session import engine, AsyncSessionLocal
from app.models.property import Property
from sqlalchemy import select

app = FastAPI(
    title="Murataj API",
    version="1.0.0",
    openapi_url="/api/openapi.json",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL] if settings.FRONTEND_URL else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_router = APIRouter()

@api_router.get("/")
async def api_root():
    return {
        "status": "ok",
        "service": "Murataj API",
        "version": "1.0.0",
        "docs": "/api/docs",
    }

app.include_router(api_router, prefix="/api", tags=["root"])
app.include_router(properties.router, prefix="/api/properties", tags=["properties"])
app.include_router(geo.router, prefix="/api/geo", tags=["geo"])

@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        result = await session.execute(select(Property).limit(1))
        first_property = result.scalars().first()
        if not first_property:
            demo_property = Property(
                id="p1",
                slug="apartament-luksoz-tirane",
                title="Apartament 2+1 pranë qendrës",
                price=120000,
                location="Tiranë",
                beds=2,
                baths=1,
                image="https://images.unsplash.com/photo-1560184897-6b6f5f6f1b3b",
                walkScore=88,
                description="Apartament i mobiluar me shije, ballkon dhe pamje.",
                matterportId=None,
            )
            session.add(demo_property)
            await session.commit()
