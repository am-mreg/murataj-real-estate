import Head from 'next/head'
import Layout from '../../components/Layout'
import PropertyGrid from '../../components/PropertyGrid'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import api from '../../lib/api'
import type { Property } from '../../types'

export default function PropertiesPage() {
  const router = useRouter()
  const { q } = router.query
  const [results, setResults] = useState<Property[] | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetch() {
      setLoading(true)
      try {
        const res = await api.get('/properties/featured')
        setResults(res.data)
      } catch (e) {
        console.error(e)
        setResults([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [q])

  return (
    <Layout>
      <Head>
        <title>Prona — Murataj Real Estate Group</title>
        <meta name="description" content={q ? `Rezultatet për: ${q}` : 'Lista e pronave të disponueshme'} />
      </Head>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-serif mb-4">Prona</h1>
        <p className="text-sm text-navy-900 mb-6">{q ? `Kërkim: ${q}` : 'Shfletoni pronat tona të përzgjedhura.'}</p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse bg-white rounded-lg h-64" />)}
          </div>
        ) : (
          <PropertyGrid properties={results || []} />
        )}
      </main>
    </Layout>
  )
}
