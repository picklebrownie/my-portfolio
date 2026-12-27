import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/utils/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/education', '/publications', '/projects', '/contact']
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }))
}
