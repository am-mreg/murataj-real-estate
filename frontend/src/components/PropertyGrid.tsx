import React from 'react'
import PropertyCard from './PropertyCard'
import SkeletonCard from './SkeletonCard'

export default function PropertyGrid({ properties }: { properties: any[] }) {
  if (!properties) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    )
  }

  return (
    <div id="featured" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map(p => <PropertyCard key={p.id} property={p} />)}
    </div>
  )
}
