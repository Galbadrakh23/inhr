import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// output: "export" үед статик файл болж үүсэхийн тулд заавал хэрэгтэй.
export const dynamic = 'force-static'

// Бүх хайлтын систем болон AI хайлтын роботуудад (Googlebot, Bingbot, PerplexityBot,
// OAI-SearchBot гэх мэт) сайт болон /files/ доторх материалыг уншихыг зөвшөөрнө.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
