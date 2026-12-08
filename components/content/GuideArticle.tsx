import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Guide } from "@/content/guides";
import { breadcrumbList } from "@/lib/seo";
import { site } from "@/lib/site";
import { AdSlot } from "@/components/layout/AdSlot";
import { JsonLd } from "./JsonLd";
import { RelatedLinks } from "./RelatedLinks";
import { SizeTable } from "./SizeTable";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function displayDate(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}

function guideJsonLd(guide: Guide) {
  const url = new URL(guide.path, site.url).toString();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.h1 },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...breadcrumbList(crumbs, guide.path), "@id": `${url}#breadcrumb` },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.h1,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: site.author.name, url: site.author.url },
        publisher: { "@type": "Organization", name: site.name, url: site.url },
      },
    ],
  };
}

export function GuideArticle({ guide }: { guide: Guide }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.h1 },
  ];

  return (
    <article className="shell max-w-[70ch] py-10 sm:py-14">
      <JsonLd data={guideJsonLd(guide)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 font-serif text-[clamp(2rem,5vw,2.75rem)] leading-tight text-ink">{guide.h1}</h1>
      <p className="mt-4 text-sm text-muted">
        By{" "}
        <a href={site.author.url} rel="author" className="text-ink underline underline-offset-4">
          {site.author.name}
        </a>{" "}
        · Updated <time dateTime={guide.updated}>{displayDate(guide.updated)}</time>
      </p>
      <p className="mt-6 text-lg leading-8 text-ink">{guide.lede}</p>

      <div className="mt-10 space-y-10">
        {guide.sections.map((section, index) => (
          <section key={section.heading} aria-labelledby={`section-${index}`}>
            <h2 id={`section-${index}`} className="font-serif text-2xl text-ink">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-7 text-ink">
              {section.blocks.map((block, blockIndex) =>
                block.kind === "p" ? (
                  <p key={blockIndex}>{block.text}</p>
                ) : (
                  <SizeTable key={blockIndex} table={block.table} heading={null} />
                ),
              )}
            </div>
            {index === 1 ? <AdSlot placement="below" /> : null}
          </section>
        ))}

        <section aria-labelledby="sources-heading">
          <h2 id="sources-heading" className="font-serif text-2xl text-ink">
            Sources
          </h2>
          <ul className="mt-3 space-y-3 text-sm leading-6 text-muted">
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="text-ink underline underline-offset-4">
                  {source.name}
                </a>
                . {source.note}
              </li>
            ))}
          </ul>
        </section>

        <RelatedLinks links={guide.related} />
      </div>
    </article>
  );
}
