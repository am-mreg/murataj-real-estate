import React, { useState } from 'react'
import { useRouter } from 'next/router'

export default function AISearch() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    router.push(`/properties?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-3">
      <label htmlFor="nlp" className="sr-only">Kërko</label>
      <input
        id="nlp"
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        placeholder="Kërko: Apartament 2+1 pranë qendrës, me ballkon"
        className="w-full rounded-md px-4 py-3 bg-white/90 border border-white/20 focus:outline-none"
      />
      <button type="submit" className="btn-primary px-4 py-2 rounded-md">
        Kërko
      </button>
    </form>
  )
}
