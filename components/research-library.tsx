"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { researchMaterials } from "@/lib/research-materials";

export function ResearchLibrary() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const results = useMemo(
    () =>
      researchMaterials.filter((material) => {
        const searchableText = [
          material.title,
          material.description,
          material.author,
          material.authorRole,
          material.format,
          ...material.keywords,
        ]
          .join(" ")
          .toLocaleLowerCase();
        return searchableText.includes(normalizedQuery);
      }),
    [normalizedQuery],
  );

  return (
    <div className="research-library">
      <label className="research-search">
        <Search aria-hidden="true" size={18} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Гарчиг, сэдэв, түлхүүр үгээр хайх"
          aria-label="Судалгааны материалаас хайх"
        />
      </label>
      <p className="research-results-count" aria-live="polite">
        {results.length} материал
      </p>
      {results.length > 0 ? (
        <div className="research-results">
          {results.map((material) => (
            <article className="research-result-card" key={material.slug}>
              <div className="research-result-meta">
                <span>{material.format}</span>
                <span>{material.author}</span>
              </div>
              <h2>
                <a href={`/research/${material.slug}`}>{material.title}</a>
              </h2>
              <p>{material.description}</p>
              <ul className="research-keywords" aria-label="Түлхүүр үг">
                {material.keywords.map((keyword) => (
                  <li key={keyword}>{keyword}</li>
                ))}
              </ul>
              <a
                className="research-result-file"
                href={encodeURI(material.filePath)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Бүрэн эхийг нээх
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <p className="research-no-results">
          Таны хайлтад тохирох материал олдсонгүй.
        </p>
      )}
    </div>
  );
}
