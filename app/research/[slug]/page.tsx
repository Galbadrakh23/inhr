import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { researchMaterials } from "@/lib/research-materials";
import { SITE_URL } from "@/lib/site";

type ResearchDetailProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return researchMaterials.map(({ slug }) => ({ slug }));
}

function findMaterial(slug: string) {
  return researchMaterials.find((material) => material.slug === slug);
}

export async function generateMetadata({
  params,
}: ResearchDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const material = findMaterial(slug);
  if (!material) notFound();

  return {
    title: `${material.title} | ХНСҮХ`,
    description: material.description,
    keywords: material.keywords,
    alternates: { canonical: `/research/${material.slug}` },
    openGraph: {
      title: material.title,
      description: material.description,
      type: "article",
      url: `/research/${material.slug}`,
      siteName: "Хүний Нөөцийн Судалгааны Үндэсний Хүрээлэн",
    },
  };
}

export default async function ResearchDetailPage({
  params,
}: ResearchDetailProps) {
  const { slug } = await params;
  const material = findMaterial(slug);
  if (!material) notFound();

  const pageUrl = new URL(`/research/${material.slug}`, SITE_URL).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DigitalDocument",
    name: material.title,
    description: material.description,
    author: {
      "@type": "Person",
      name: material.author,
      jobTitle: material.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: "Хүний Нөөцийн Судалгааны Үндэсний Хүрээлэн",
      url: SITE_URL,
    },
    encodingFormat: material.mimeType,
    inLanguage: "mn",
    isAccessibleForFree: true,
    keywords: material.keywords.join(", "),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
  };

  return (
    <main className="research-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="research-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Нүүр</a>
        <span aria-hidden="true">/</span>
        <a href="/research">Судалгааны сан</a>
        <span aria-hidden="true">/</span>
        <span>{material.title}</span>
      </nav>
      <article className="research-detail-card">
        <p className="eyebrow">
          <span /> Нээлттэй судалгааны материал
        </p>
        <h1>{material.title}</h1>
        <p className="research-detail-description">{material.description}</p>
        <dl className="research-detail-metadata">
          <div>
            <dt>Зохиогч</dt>
            <dd>{material.author}</dd>
          </div>
          <div>
            <dt>Албан тушаал</dt>
            <dd>{material.authorRole}</dd>
          </div>
          <div>
            <dt>Файлын төрөл</dt>
            <dd>{material.format}</dd>
          </div>
          <div>
            <dt>Нийтлэгч</dt>
            <dd>Хүний Нөөцийн Судалгааны Үндэсний Хүрээлэн</dd>
          </div>
        </dl>
        <div className="research-detail-keywords">
          {material.keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
        <a
          className="research-detail-file"
          href={encodeURI(material.filePath)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Бүрэн эхийг нээх / татах
          <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </article>
      <a className="research-back-link" href="/research">
        <ArrowLeft aria-hidden="true" size={16} />
        Судалгааны сан руу буцах
      </a>
    </main>
  );
}
