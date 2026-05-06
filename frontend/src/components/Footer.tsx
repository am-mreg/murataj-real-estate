import React from 'react'
import Link from 'next/link'

export default function Footer(){
  return (
    <footer className="bg-navy-900 text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="font-serif text-lg">Murataj Real Estate Group</h4>
          <p className="text-sm mt-2">Tel: <strong>068 800 6346</strong></p>
          <p className="text-sm mt-1">Rruga Shembull 12, Tiranë, Shqipëri</p>
        </div>

        <div>
          <h5 className="font-semibold">Shërbimet</h5>
          <ul className="mt-2 text-sm space-y-1">
            <li><Link href="/properties"><a>Shitje & Qira</a></Link></li>
            <li><Link href="/geo"><a>Kontrolli i Tokës</a></Link></li>
            <li><Link href="/contact"><a>Konsultim</a></Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold">Lidhje</h5>
          <ul className="mt-2 text-sm space-y-1">
            <li><a href="https://www.instagram.com/muratajrealestate/" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://www.facebook.com/p/Murataj-Imobiliar-61576383746651/" target="_blank" rel="noreferrer">Facebook</a></li>
            <li><Link href="/legal/privacy"><a>Privacy Policy</a></Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-700 text-center py-4 text-xs">
        © {new Date().getFullYear()} Murataj Real Estate Group. Të gjitha të drejtat e rezervuara.
      </div>
    </footer>
  )
}
