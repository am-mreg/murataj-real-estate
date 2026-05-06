import Head from 'next/head'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import PropertyGrid from '../components/PropertyGrid'
import { useEffect, useState } from 'react'
import api from '../lib/api'
import type { Property } from '../types'

export default function HomePage() {
  const [featured, setFeatured] = useState<Property[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadFeatured() {
      setLoading(true)
      try {
        const res = await api.get('/properties/featured')
        setFeatured(res.data)
      } catch (error) {
        console.error(error)
        setFeatured([])
      } finally {
        setLoading(false)
      }
    }
    loadFeatured()
  }, [])

  return (
    <Layout>
      <Head>
        <title>Murataj Real Estate Group</title>
        <meta name="description" content="Luks i trashëguar në pronat premium në Shqipëri." />
      </Head>

      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif text-emerald-900">Prona të përzgjedhura</h2>
            <p className="text-sm text-navy-900 mt-2">Shfletoni ofertat tona më të mira dhe kërkoni direkt në katalog.</p>
          </div>
          <a href="/properties" className="text-sm underline">Trego të gjitha pronat</a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse bg-white rounded-lg h-64" />)}
          </div>
        ) : (
          <PropertyGrid properties={featured} />
        )}
      </section>
    </Layout>
  )
}
