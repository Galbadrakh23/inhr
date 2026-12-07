import type { Metadata } from "next";
import { ResearchLibrary } from "@/components/research-library";

export const metadata: Metadata = {
  title: "Нээлттэй судалгааны сан | Хүний Нөөцийн Судалгааны Үндэсний Хүрээлэн",
  description:
    "Хүний нөөцийн судалгаа, сургалт, мэргэжлийн хөгжлийн нээлттэй материалын сан. Гарчиг, сэдэв болон түлхүүр үгээр хайж, бүрэн эхийг уншина уу.",
  alternates: { canonical: "/research" },
  keywords: [
    "хүний нөөцийн судалгаа",
    "судалгааны сан",
    "сургалтын материал",
    "Монгол",
  ],
};

export default function ResearchPage() {
  return (
    <main className="research-catalog-page">
      <nav className="research-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Нүүр</a>
        <span aria-hidden="true">/</span>
        <span>Судалгааны сан</span>
      </nav>
      <header className="research-catalog-heading">
        <p className="eyebrow">
          <span /> Нээлттэй мэдлэг
        </p>
        <h1>Судалгаа, сургалтын материалын сан</h1>
        <p>
          Хүний нөөцийн чиглэлийн судалгаа, өгүүлэл болон сургалтын материалыг
          хайж, эх файлтай нь танилцана уу.
        </p>
      </header>
      <a className="research-json-link" href="/research-index.json">
        Мэдээллийг JSON хэлбэрээр авах
      </a>
      <ResearchLibrary />
    </main>
  );
}
