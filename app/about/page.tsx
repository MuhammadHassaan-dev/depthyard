import Link from "next/link";
import { TrustPage } from "@/components/content/TrustPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `About — ${site.name}`,
  description: `${site.name} is built and maintained by ${site.author.name}. Quantity calculators for concrete, gravel, mulch, and paint, with every default sourced.`,
  path: "/about",
});

const link = "underline decoration-line underline-offset-4";

export default function AboutPage() {
  return (
    <TrustPage
      path="/about"
      title="About"
      lede={`${site.name} publishes quantity calculators for concrete, gravel, mulch, and paint. Each one answers a size with a number you can check.`}
    >
      <h2 className="pt-2 font-serif text-2xl text-ink">Who runs {site.name}</h2>
      <p>
        {site.name} is built and maintained by{" "}
        <a href={site.author.url} rel="author" className={link}>
          {site.author.name}
        </a>
        , a software developer. I made these calculators because the quantity tools I found hid their assumptions,
        rounded numbers without saying so, or buried the result under ads. Every default on this site lists its
        source, and every worked example is produced by the same code as the calculator. If something looks wrong,
        write to{" "}
        <a href={`mailto:${site.contactEmail}`} className={link}>
          {site.contactEmail}
        </a>{" "}
        and I&apos;ll fix it.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-ink">How the calculators work</h2>
      <p>
        The heading, the formula, the worked example, and the questions are in the page itself. The form recalculates
        in your browser as you type. Nothing you type is sent to a server.
      </p>
      <p>
        Waste, bag yield, gravel density, and paint coverage start from labeled defaults. The source and the date it
        was checked are printed on each calculator. If the bag or the can prints a different number, that number wins:
        change the field and the result uses yours.
      </p>
      <p>
        The site does not show prices, suppliers, or city pages, because those change from place to place and a
        national formula cannot know them. It also does not round an order up to the next quarter yard and call that a
        supplier&apos;s rule. Ask your supplier about their minimums.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-ink">Guides</h2>
      <p>
        The{" "}
        <Link href="/guides" className={link}>
          guides
        </Link>{" "}
        answer the questions behind the numbers, such as how thick to pour a patio or how deep to spread mulch, with
        sources you can follow.
      </p>
    </TrustPage>
  );
}
