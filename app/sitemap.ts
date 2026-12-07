import { readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import type { MetadataRoute } from 'next'
import { researchMaterials } from '@/lib/research-materials'
import { SITE_URL } from '@/lib/site'

// output: "export" үед статик файл болж үүсэхийн тулд заавал хэрэгтэй.
export const dynamic = 'force-static'

// Хайлтын системд мэдэгдэх баримтын төрлүүд. Бусад файл (түр файл гэх мэт) sitemap-д орохгүй.
const DOCUMENT_EXTENSIONS = new Set(['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx'])

// public/files/ доторх бүх баримтыг build хийх үед автоматаар цуглуулна:
// шинэ файл хуулахад sitemap.xml-д өөрөө нэмэгдэнэ, гараар бүртгэх шаардлагагүй.
function listDocuments(dir: string, urlPath: string): string[] {
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return []
  }
  return entries
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const entryUrl = `${urlPath}/${encodeURIComponent(entry.name)}`
      if (entry.isDirectory()) return listDocuments(path.join(dir, entry.name), entryUrl)
      const isDocument = DOCUMENT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      return isDocument && !entry.name.startsWith('~$') && statSync(path.join(dir, entry.name)).size > 0
        ? [entryUrl]
        : []
    })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const documents = listDocuments(path.join(process.cwd(), 'public', 'files'), '/files')
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/research`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/research-index.json`, priority: 0.7 },
    ...researchMaterials.map((material) => ({
      url: `${SITE_URL}/research/${material.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...documents.map((url) => ({ url: `${SITE_URL}${url}`, priority: 0.6 })),
  ]
}
