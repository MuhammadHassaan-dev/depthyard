import Link from "next/link";
import { TrustPage } from "@/components/content/TrustPage";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Guides — ${site.name}`,
  description: "Plain answers to the questions behind the calculators: how thick to pour a slab, how deep to spread mulch, and what the numbers assume.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <TrustPage
      path="/guides"
      title="Guides"
      lede="The calculators give you a number. These guides explain what number to type in, with sources you can check."
    >
      <ul className="space-y-4">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={guide.path} className="block rounded-2xl border border-line bg-field p-4">
              <span className="font-serif text-xl text-ink">{guide.h1}</span>
              <span className="mt-1 block text-sm leading-6 text-muted">{guide.lede}</span>
            </Link>
          </li>
        ))}
      </ul>
    </TrustPage>
  );
}
