import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import Layout from '../../components/Layout'
import PropertyDetail from '../../components/PropertyDetail'
import { fetchFeatured, fetchPropertyBySlug } from '../../lib/api'
import type { Property } from '../../types'

export default function PropertyPage({ property }: { property: Property | null }) {
  if (!property) {
    return (
      <Layout>
        <main className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-xl font-serif">Pronë nuk u gjet</h2>
          <p className="mt-4">Kjo pronë nuk është më në dispozicion ose URL është e pasaktë.</p>
        </main>
      </Layout>
    )
  }

  return (
    <Layout>
      <Head>
        <title>{property.title} — Murataj</title>
        <meta name="description" content={property.description || 'Detaje prona'} />
        <meta property="og:title" content={property.title} />
        <meta property="og:description" content={property.description || ''} />
        <meta property="og:image" content={property.image || '/assets/placeholder.webp'} />
      </Head>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PropertyDetail property={property} />
      </main>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Në scaffold përdorim featured mock; në prod merrni nga DB
  const featured = await fetchFeatured()
  const paths = (featured || []).map((p: any) => ({ params: { slug: p.slug } }))
  return { paths, fallback: 'blocking' }
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const slug = params?.slug as string
    const property = await fetchPropertyBySlug(slug)
    return { props: { property }, revalidate: 60 }
  } catch (e) {
    return { props: { property: null }, revalidate: 60 }
  }
}
