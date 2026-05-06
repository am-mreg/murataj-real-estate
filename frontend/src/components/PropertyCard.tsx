import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Property } from '../types'

type Props = {
  property: Pick<Property, 'id' | 'title' | 'slug' | 'price' | 'location' | 'beds' | 'baths' | 'image' | 'walkScore'>
}

export default function PropertyCard({ property }: Props){
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm border">
      <Link href={`/properties/${property.slug}`}>
        <a className="block">
          <div className="relative h-48 w-full">
            <Image src={property.image || '/assets/placeholder.svg'} alt={property.title} layout="fill" objectFit="cover" className="transition-transform hover:scale-105" />
            <div className="absolute top-3 left-3 bg-white/80 text-xs px-2 py-1 rounded">{property.location}</div>
            <div className="absolute top-3 right-3 bg-emerald-900 text-cream text-xs px-2 py-1 rounded">Walk {property.walkScore ?? '—'}</div>
          </div>

          <div className="p-4">
            <h3 className="font-serif text-lg text-emerald-900">{property.title}</h3>
            <p className="text-sm text-navy-900 mt-1">{property.beds} dhoma • {property.baths} banjo</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-lg font-semibold">{property.price.toLocaleString()} €</div>
              <div className="text-sm text-gray-500">ID: {property.id}</div>
            </div>
          </div>
        </a>
      </Link>
    </article>
  )
}
