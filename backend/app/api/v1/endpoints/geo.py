from fastapi import APIRouter, HTTPException
import httpx
from app.core.config import settings

router = APIRouter()

@router.get("/parcel-status")
async def parcel_status(lat: float, lon: float):
    """
    Thërret ASIG Geoportal për të marrë statusin e parcelës.
    Ky endpoint është një wrapper; kërkohet ASIG API key në env.
    """
    try:
        # Koncept: thirrje në ASIG REST API (pseudokod)
        url = f"{settings.ASIG_BASE}/parcel?lat={lat}&lon={lon}&key={settings.ASIG_API_KEY}"
        async with httpx.AsyncClient(timeout=10) as client:
            r = await client.get(url)
            r.raise_for_status()
            data = r.json()
        # Përpunoni dhe kthejeni statusin: 'bujqësore' | 'e ndertueshme' | 'unknown'
        status = data.get('land_use', 'unknown')
        return {"status": status, "raw": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
