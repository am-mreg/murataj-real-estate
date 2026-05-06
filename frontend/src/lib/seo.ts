export function generateMeta({ title, description, image, url }: { title: string, description: string, image?: string, url?: string }) {
  return {
    title,
    description,
    image,
    url
  }
}
