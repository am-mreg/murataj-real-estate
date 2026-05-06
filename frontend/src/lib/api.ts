import axios from 'axios'

const isServer = typeof window === 'undefined'
const serverBase = process.env.API_SERVER_BASE || 'http://localhost:8000/api'
const defaultBase = isServer ? serverBase : '/api'
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE || defaultBase,
  timeout: 10000,
})

const SAMPLE_FEATURED = [
  {
    id: 'p1',
    slug: 'apartament-luksoz-tirane',
    title: 'Apartament 2+1 pranë qendrës',
    price: 120000,
    location: 'Tiranë',
    beds: 2,
    baths: 1,
    image: 'https://images.unsplash.com/photo-1560184897-6b6f5f6f1b3b',
    walkScore: 88,
    description: 'Apartament i mobiluar me shije, ballkon dhe pamje.',
    matterportId: null,
  },
]

export async function fetchFeatured() {
  try {
    const res = await api.get('/properties/featured')
    return res.data || []
  } catch (e) {
    if (isServer && !process.env.NEXT_PUBLIC_API_BASE) {
      return SAMPLE_FEATURED
    }
    console.error('fetchFeatured error', e)
    return []
  }
}

export async function fetchPropertyBySlug(slug: string) {
  try {
    const res = await api.get(`/properties/slug/${slug}`)
    return res.data
  } catch (e) {
    if (isServer && !process.env.NEXT_PUBLIC_API_BASE) {
      return SAMPLE_FEATURED.find((item) => item.slug === slug) || null
    }
    throw e
  }
}

export default api
