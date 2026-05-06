export interface Property {
  id: string
  slug: string
  title: string
  price: number
  location: string
  beds: number
  baths: number
  image?: string
  walkScore?: number
  description?: string
  matterportId?: string
}
