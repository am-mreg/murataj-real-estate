import Head from 'next/head'
import Layout from '../components/Layout'
import GeoDataMap from '../components/GeoDataMap'

export default function GeoPage(){
  return (
    <Layout>
      <Head>
        <title>Albanian Geo-Data Center — Murataj</title>
        <meta name="description" content="Kontrolli i statusit të tokës, Street View ASIG, topografi dhe plane urbanistike." />
      </Head>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-serif mb-4">Albanian Geo-Data Center</h1>
        <p className="mb-6">Harta interaktive me shtresa: Statusi i Tokës, Street View, Topografi dhe plane urbanistike.</p>

        <div className="rounded-lg overflow-hidden border">
          <GeoDataMap />
        </div>
      </main>
    </Layout>
  )
}
