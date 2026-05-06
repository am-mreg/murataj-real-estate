import Link from 'next/link'
import React from 'react'

export default function Header(){
  return (
    <header className="w-full bg-cream border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        <Link href="/">
          <a className="flex items-center gap-3">
            <img src="/assets/logo.svg" alt="Murataj" className="h-10 w-auto" />
            <span className="font-serif text-xl text-emerald-900">Murataj</span>
          </a>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-navy-900">
          <Link href="/properties"><a>Prona</a></Link>
          <Link href="/geo"><a>Geo-Data</a></Link>
          <Link href="/contact"><a>Kontakt</a></Link>
          <a href="https://www.instagram.com/muratajrealestate/" target="_blank" rel="noreferrer" className="underline">Instagram</a>
        </nav>

        <div className="flex items-center gap-3">
          <a href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="btn-primary px-4 py-2 rounded-md hidden sm:inline-flex">Chat WhatsApp</a>
          <button className="md:hidden p-2 rounded bg-white/5">☰</button>
        </div>
      </div>
    </header>
  )
}
