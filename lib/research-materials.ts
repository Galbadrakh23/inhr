export type ResearchMaterial = {
  slug: string
  title: string
  description: string
  author: string
  authorRole: string
  filePath: string
  format: 'PDF' | 'DOCX'
  mimeType: string
  keywords: string[]
}

const author = 'Г. Тэгшбүрэн'
const authorRole = 'ХНСҮХ-ийн захирал · Сургагч багш · Профессор, доктор'

export const researchMaterials: ResearchMaterial[] = [
  {
    slug: 'evp-heregjuulelt-roi',
    title: 'EVP хэрэгжүүлэлт ба ROI',
    description: 'EVP хэрэгжүүлэлт болон хөрөнгө оруулалтын өгөөжийн тухай материал.',
    author,
    authorRole,
    filePath: '/files/tegshburen/EVP хэрэгжүүлэлт ба ROI.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['EVP', 'ROI', 'хүний нөөц', 'хөрөнгө оруулалтын өгөөж'],
  },
  {
    slug: 'evp',
    title: 'EVP',
    description: 'Ажил олгогчийн үнэ цэнийн саналын тухай материал.',
    author,
    authorRole,
    filePath: '/files/tegshburen/EVP.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['EVP', 'ажил олгогчийн үнэ цэнийн санал', 'хүний нөөц'],
  },
  {
    slug: 'hnu-terguun-turshlaga',
    title: 'ХНУ-ын тэргүүн туршлага',
    description: 'Хүний нөөцийн удирдлагын тэргүүн туршлагын материал.',
    author,
    authorRole,
    filePath: '/files/tegshburen/ХНУ-ын тэргүүн туршлага.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['ХНУ', 'хүний нөөцийн удирдлага', 'тэргүүн туршлага'],
  },
  {
    slug: 'ai-hun-ajil-bolovsrol',
    title: 'AI-ийн эринд хүн, ажил, боловсрол 3-ын хамаарал',
    description: 'AI-ийн эрин үеийн хүн, ажил, боловсролын хамаарлын тухай материал.',
    author,
    authorRole,
    filePath: '/files/tegshburen/GHR_Forum_Surgalt.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['AI', 'хиймэл оюун ухаан', 'ажил', 'боловсрол', 'хүний нөөц'],
  },
  {
    slug: 'global-hr-forum-2026-article',
    title: 'Глобаль ХН форум 2026 — эрдэм шинжилгээний өгүүлэл',
    description: 'Глобаль ХН форум 2026-д зориулсан эрдэм шинжилгээний өгүүлэл.',
    author,
    authorRole,
    filePath: '/files/tegshburen/Глобаль ХН форум 2026  эрдэм шинжилгээний өгүүлэл.docx',
    format: 'DOCX',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    keywords: ['Глобаль ХН форум', '2026', 'эрдэм шинжилгээний өгүүлэл'],
  },
  {
    slug: 'mongol-toriin-salbar-hnu-zagvar-bodlogo',
    title: 'Монголын төрийн салбарын хүний нөөцийн удирдлагын загвар бодлого',
    description:
      'Монголын төрийн салбарын хүний нөөцийн удирдлагын загвар бодлогын материал.',
    author,
    authorRole,
    filePath:
      '/files/tegshburen/Монголын төрийн салбарын хүний нөөцийн удирдлагын загвар бодлого.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['төрийн салбар', 'хүний нөөцийн удирдлага', 'загвар бодлого'],
  },
  {
    slug: 'toriin-hnu-terguun-turshlaga-hr-day-2026',
    title: 'Төрийн ХНУ-ын тэргүүн туршлага — HR Day 2026',
    description:
      'Төрийн хүний нөөцийн удирдлагын тэргүүн туршлагын HR Day 2026 материал.',
    author,
    authorRole,
    filePath:
      '/files/tegshburen/Төрийн ХНУ-ын тэргүүн туршлага — HR Day 2026.pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    keywords: ['төрийн ХНУ', 'тэргүүн туршлага', 'HR Day', '2026'],
  },
  {
    slug: 'evp-comparative-research-report',
    title: 'EVP хэрэгжүүлэлт ба ROI — Харьцуулсан Судалгааны Тайлан',
    description: 'EVP хэрэгжүүлэлт ба ROI-ийн харьцуулсан судалгааны тайлан.',
    author,
    authorRole,
    filePath:
      '/files/tegshburen/EVP Хэрэгжүүлэлт ба ROI — Харьцуулсан Судалгааны Тайлан (Word).docx',
    format: 'DOCX',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    keywords: ['EVP', 'ROI', 'харьцуулсан судалгаа', 'судалгааны тайлан'],
  },
]
