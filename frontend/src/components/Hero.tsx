import React from 'react'
import AISearch from './AISearch'
import Link from 'next/link'

export default function Hero(){
  return (
    <header className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-emerald-100 via-white to-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.8),_transparent_35%),linear-gradient(180deg,_rgba(14,54,45,.55),_rgba(14,54,45,.15))]" />
      <div className="relative z-10 flex flex-col items-start justify-center h-full max-w-6xl mx-auto px-6">
        <div className="bg-white/85 backdrop-blur-md rounded-xl p-8 max-w-2xl border border-emerald-200 shadow-lg">
          <h1 className="text-4xl md:text-5xl font-serif text-emerald-900 mb-2">Murataj Real Estate Group</h1>
          <p className="text-lg text-navy-900 mb-6">Luks i trashëguar. Zgjidhni pronën tuaj me besim dhe ekspertizë lokale.</p>

          <AISearch />

          <div className="mt-6 flex gap-4">
            <Link href="/contact">
              <a className="btn-primary px-6 py-3 rounded-md inline-flex items-center">Kontaktoni</a>
            </Link>
            <a href="#featured" className="text-sm text-navy-900 self-center underline">Shfleto prona</a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 z-20 text-sm text-emerald-900/90">
        <span className="bg-white/90 px-3 py-1 rounded">Tel: <strong>068 800 6346</strong></span>
      </div>
    </header>
  )
}
