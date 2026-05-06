import React, { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

export default function GeoDataMap(){
  const mapContainer = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<any>(null)
  const [layers, setLayers] = useState({
    zoning: true,
    streetview: false,
    topo: false
  })

  useEffect(()=>{
    if(mapRef.current) return
    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [19.8187, 41.3275],
      zoom: 8
    })
    mapRef.current = map

    map.on('load', ()=>{
      // Hook: shtoni burime/tiles nga ASIG ose Esri kur keni token
      // Shembull: shtim i një layer WMS (konceptual)
      // map.addSource('asig-zoning', { type: 'raster', tiles: ['https://geoportal.asig.gov.al/.../tile/{z}/{x}/{y}.png'] })
      // map.addLayer({ id: 'zoning-layer', type: 'raster', source: 'asig-zoning', layout: { visibility: 'visible' } })
    })

    return ()=> map.remove()
  },[])

  function toggleLayer(key: keyof typeof layers) {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }))
    // Logikë për të aktivizuar/deaktivizuar layer në mapRef.current
  }

  return (
    <div className="flex flex-col md:flex-row">
      <aside className="w-full md:w-72 p-4 bg-cream border-r">
        <h3 className="font-serif text-lg mb-3">Shtresa</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between">
            <span>Statusi i Tokës (ASIG)</span>
            <input type="checkbox" checked={layers.zoning} onChange={()=>toggleLayer('zoning')} />
          </label>
          <label className="flex items-center justify-between">
            <span>Street View (ASIG)</span>
            <input type="checkbox" checked={layers.streetview} onChange={()=>toggleLayer('streetview')} />
          </label>
          <label className="flex items-center justify-between">
            <span>Topografi / Planifikim</span>
            <input type="checkbox" checked={layers.topo} onChange={()=>toggleLayer('topo')} />
          </label>
        </div>

        <div className="mt-6 text-sm text-navy-900">
          <p className="font-semibold">Kërko parcelën</p>
          <p className="text-xs">Vendosni adresën ose koordinatat për të parë statusin e tokës.</p>
        </div>
      </aside>

      <div className="flex-1 h-[70vh] relative">
        <div ref={mapContainer} className="absolute inset-0" />
        {/* Koncept: kur user klikon parcelë, bëhet fetch në backend që thërret ASIG Geoportal API dhe tregon "bujqësore" ose "e ndertueshme" */}
      </div>
    </div>
  )
}
