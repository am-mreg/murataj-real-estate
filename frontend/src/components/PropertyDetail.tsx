import React from 'react'
import Image from 'next/image'
import MortgageCalculator from './MortgageCalculator'
import type { Property } from '../types'

export default function PropertyDetail({ property }: { property: Property }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="rounded-lg overflow-hidden border">
          {/* Carousel placeholder */}
          <div className="relative h-96 bg-gray-100">
            <Image src={property.image || '/assets/placeholder.svg'} layout="fill" objectFit="cover" alt={property.title} />
          </div>
        </div>

        <div className="mt-6">
          <h1 className="text-2xl font-serif text-emerald-900">{property.title}</h1>
          <p className="text-sm text-navy-900 mt-2">{property.description}</p>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold">Matterport 3D Tour</h3>
          <div className="mt-3 border rounded overflow-hidden">
            {/* Embed Matterport iframe when ID available */}
            {property.matterportId ? (
              <iframe src={`https://my.matterport.com/show/?m=${property.matterportId}`} className="w-full h-96" />
            ) : (
              <div className="p-6 text-sm text-gray-500">3D tour nuk është i disponueshëm për këtë pronë.</div>
            )}
          </div>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="bg-white p-4 rounded border">
          <div className="text-sm text-gray-500">Çmimi</div>
          <div className="text-2xl font-semibold mt-1">{property.price.toLocaleString()} €</div>
          <a href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g,'')}?text=Interesim%20për%20pronën%20${encodeURIComponent(property.title)}`} target="_blank" rel="noreferrer" className="btn-primary block text-center mt-4 py-2 rounded">Chat on WhatsApp</a>
        </div>

        <MortgageCalculator price={property.price} />
      </aside>
    </div>
  )
}
