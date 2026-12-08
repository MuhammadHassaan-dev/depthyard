import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/content/GuideArticle";
import { guideBySlug, guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const guide = guideBySlug((await params).slug);
  return guide ? pageMetadata(guide) : {};
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  return <GuideArticle guide={guide} />;
}
