import { concreteBag60, concreteBag80, gravelDensity, mulchBag2, wasteDefault } from "@/data/defaults";
import { bagsForYield, concreteFigures, gravelFigures, mulchFigures } from "@/lib/examples";
import { formatDefault } from "@/lib/format";
import type { RelatedLink } from "./pages";
import type { SizeTable } from "./sizes";

export type GuideBlock = { kind: "p"; text: string } | { kind: "table"; table: SizeTable };

export type GuideSection = { heading: string; blocks: readonly GuideBlock[] };

export type GuideSource = { name: string; url: string; note: string };

export type Guide = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  published: string;
  updated: string;
  sections: readonly GuideSection[];
  sources: readonly GuideSource[];
  related: readonly RelatedLink[];
};

const waste = wasteDefault.value;
const p = (text: string): GuideBlock => ({ kind: "p", text });

// --- Concrete patio thickness ------------------------------------------------

const patio = { lengthFt: 10, widthFt: 12 };
const patioAt = (thicknessIn: number) =>
  concreteFigures({ ...patio, thicknessIn, wastePercent: waste, yieldCubicFeet: concreteBag80.value });
const patio35 = patioAt(3.5);
const patio4 = patioAt(4);
const patio5 = patioAt(5);
const patio6 = patioAt(6);
const patioBase = gravelFigures({
  ...patio,
  thicknessIn: 4,
  wastePercent: waste,
  tonsPerCubicYard: gravelDensity.value,
});
const extraInchYards = (Number(patio5.orderYards) - Number(patio4.orderYards)).toFixed(2);
const extraInchBags = Number(patio5.bags) - Number(patio4.bags);

const patioThickness: Guide = {
  slug: "concrete-patio-thickness",
  path: "/guides/concrete-patio-thickness",
  title: "How Thick Should a Concrete Patio Be? 4 in, 5 in, or 6 in",
  description: `A patio slab is usually poured 4 in thick, and the residential code minimum for a slab on ground is 3½ in. See how each extra inch changes the yards and bags for a 10 x 12 patio.`,
  h1: "How thick should a concrete patio be?",
  lede: "For a patio or walkway that only carries people, 4 inches is the usual thickness. Go thicker where the slab will carry a vehicle or a heavy load, and check what your local code and any equipment maker ask for.",
  published: "2026-12-08",
  updated: "2026-12-08",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        p(
          "Most patios, walkways, and shed bases are poured 4 in thick. The International Residential Code sets 3½ in as the minimum for a concrete slab-on-ground floor, so 4 in gives a little margin over that floor while staying economical for a slab that only sees foot traffic.",
        ),
        p(
          "Pour thicker where the load is heavier. A slab that will carry a car, a loaded trailer, or a heavy hot tub is commonly poured 5 to 6 in, and some equipment makers publish their own pad requirement. When a manufacturer or your building department gives a number, that number wins over any rule of thumb on this page.",
        ),
      ],
    },
    {
      heading: "What each inch costs on a 10 x 12 patio",
      blocks: [
        p(
          `Thickness changes the order in direct proportion. The table below is a 10 by 12 ft patio with ${waste}% waste, worked out by the same code as the slab calculator. Moving from 4 in to 5 in adds ${extraInchYards} cu yd, which is ${extraInchBags} more ${concreteBag80.label}s.`,
        ),
        {
          kind: "table",
          table: {
            caption: `Concrete for a 10 x 12 ft patio with ${waste}% waste`,
            headers: ["Thickness", "Order cu yd", "80 lb bags", "60 lb bags"],
            rows: (
              [
                ["3.5 in", patio35],
                ["4 in", patio4],
                ["5 in", patio5],
                ["6 in", patio6],
              ] as const
            ).map(([label, f]) => [label, f.orderYards, f.bags, bagsForYield(f.orderCubicFeet, concreteBag60.value)]),
          },
        },
        p(
          `At 4 in the patio is ${patio4.orderYards} cu yd, or ${patio4.bags} bags of 80 lb. At 6 in it is ${patio6.orderYards} cu yd and ${patio6.bags} bags, half again as much concrete. That jump is why it pays to decide the thickness before you buy, not while the truck is waiting.`,
        ),
      ],
    },
    {
      heading: "The base matters as much as the slab",
      blocks: [
        p(
          "A thick slab on soft, uneven ground can still crack. The usual practice is to strip the topsoil, compact the ground, and lay a compacted gravel base, often around 4 in, before setting the forms. The base drains water away from the slab and gives it an even surface to sit on.",
        ),
        p(
          `For the same 10 by 12 ft patio, a 4 in gravel base with ${waste}% waste is ${patioBase.orderYards} cu yd, about ${patioBase.tons} tons at ${formatDefault(gravelDensity.value)} tons per cubic yard. The gravel calculator works out any other size and lets you change the density to match the stone your supplier sells.`,
        ),
      ],
    },
    {
      heading: "Measure the depth you will really pour",
      blocks: [
        p(
          "The thickness that matters is the depth inside the forms, not the number you planned. Run a string line across the top of the forms and measure down to the base at several points. A few low spots of half an inch across a whole patio add up to more concrete than the plan shows, which is one reason the calculator adds a waste allowance.",
        ),
        p(
          "If the depth varies, use the average of your measurements in the calculator, then keep the waste allowance in place. It is cheaper to have a few bags left over than to stop halfway through a pour and drive to the store.",
        ),
      ],
    },
    {
      heading: "Bags or ready-mix?",
      blocks: [
        p(
          `Bags make sense for small slabs that you can mix in batches. Around the size of this patio, ${patio4.bags} bags of 80 lb is a long day of mixing for two people, so it is worth asking a ready-mix plant for a quote on ${patio4.orderYards} cu yd too. Plants often charge a short-load fee below a minimum order, so ask what that minimum is before you compare prices.`,
        ),
      ],
    },
  ],
  sources: [
    {
      name: "International Residential Code, section R506.1, concrete floors on ground",
      url: "https://codes.iccsafe.org/content/IRC2021P2/chapter-5-floors",
      note: "Sets a 3½ in minimum thickness for concrete slab-on-ground floors. Your jurisdiction may adopt a different edition or amend it.",
    },
    {
      name: concreteBag80.sourceName,
      url: concreteBag80.sourceUrl,
      note: `Bag yields used in the table: about ${formatDefault(concreteBag80.value)} cu ft per 80 lb bag and ${formatDefault(concreteBag60.value)} cu ft per 60 lb bag.`,
    },
  ],
  related: [
    {
      href: "/concrete-slab-calculator",
      title: "Concrete slab calculator",
      summary: "Any length, width, and thickness, with waste and bag yield on the form.",
    },
    {
      href: "/concrete-slab-calculator/10x12",
      title: "10 x 12 slab",
      summary: `${patio4.orderYards} cu yd or ${patio4.bags} bags of 80 lb at 4 in, with a table for 5 and 6 in.`,
    },
    {
      href: "/gravel-calculator",
      title: "Gravel calculator",
      summary: "Cubic yards and tons for the base under the slab.",
    },
  ],
};

// --- Mulch depth --------------------------------------------------------------

const bed = { lengthFt: 10, widthFt: 10 };
const bedAt = (thicknessIn: number) =>
  mulchFigures({ ...bed, thicknessIn, wastePercent: waste, bagCubicFeet: mulchBag2.value });
const bed1 = bedAt(1);
const bed2 = bedAt(2);
const bed3 = bedAt(3);
const bed4 = bedAt(4);

const mulchDepth: Guide = {
  slug: "how-deep-should-mulch-be",
  path: "/guides/how-deep-should-mulch-be",
  title: "How Deep Should Mulch Be? 2 to 4 Inches, and When to Top Up",
  description:
    "Extension services recommend 2 to 4 in of mulch, with fine mulch at the low end and coarse mulch at the high end. See how many bags a 10 x 10 bed needs at each depth.",
  h1: "How deep should mulch be?",
  lede: "Two to three inches suits most beds, and coarse bark can go to four. Count the old mulch that is already there, keep it off tree trunks and plant stems, and top up only the difference.",
  published: "2026-12-08",
  updated: "2026-12-08",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        p(
          "University of Illinois Extension recommends 2 to 4 in of mulch: 2 to 3 in for fine or composted material, and 3 to 4 in for coarse bark and wood chips. Coarse pieces leave more air between them, so a deeper layer still lets water and air reach the soil.",
        ),
        p(
          "Rutgers Cooperative Extension adds an important limit: the total depth, old and new mulch together, should not go past about 3 in. Mulch that keeps piling up year after year can starve roots of air and hold too much water against them.",
        ),
      ],
    },
    {
      heading: "Keep it off trunks and stems",
      blocks: [
        p(
          "Pull mulch back from the base of trees and shrubs. Illinois Extension advises leaving at least 4 in of bare ground around a trunk. A cone of mulch piled against the bark, often called a mulch volcano, keeps the bark wet and invites rot, disease, and rodents.",
        ),
        p(
          "Spread the mulch out wide instead of piling it high. A broad, even ring does more for a tree than a deep mound against its trunk.",
        ),
      ],
    },
    {
      heading: "How many bags each depth takes",
      blocks: [
        p(
          `Depth changes the order quickly. This table is a 10 by 10 ft bed, 100 sq ft, with ${waste}% waste and ${mulchBag2.label}s. Each extra inch on that bed adds about ${bed1.orderYards} cu yd.`,
        ),
        {
          kind: "table",
          table: {
            caption: `Mulch for a 10 x 10 ft bed with ${waste}% waste`,
            headers: ["Depth", "Order cu yd", "2 cu ft bags"],
            rows: (
              [
                ["1 in (top-up)", bed1],
                ["2 in", bed2],
                ["3 in", bed3],
                ["4 in", bed4],
              ] as const
            ).map(([label, f]) => [label, f.orderYards, f.bags]),
          },
        },
        p(
          `A fresh 3 in layer on bare soil is ${bed3.bags} bags. If 2 in of last year's mulch is still there, a 1 in top-up is only ${bed1.bags} bags. Measuring before you buy is the easiest way to save money on mulch.`,
        ),
      ],
    },
    {
      heading: "How to top up",
      blocks: [
        p(
          "Push a ruler or a trowel down through the old mulch until it touches soil and read the depth in a few places. Subtract that from your target depth, and use the difference in the mulch calculator. If the old layer has matted into a crust, rake it loose first so water can get through.",
        ),
        p(
          "Organic mulch breaks down as it ages, which is good for the soil, so most beds need a top-up once a year or so rather than a whole new layer. Fine mulch breaks down faster than coarse bark.",
        ),
      ],
    },
    {
      heading: "Bags or bulk?",
      blocks: [
        p(
          `Bags are easy to carry and store. For bigger beds, compare the bag price with a bulk yard from a landscape supplier. A 3 in layer on this 100 sq ft bed is ${bed3.orderYards} cu yd, so a single cubic yard of bulk mulch would come close to covering it.`,
        ),
      ],
    },
  ],
  sources: [
    {
      name: "University of Illinois Extension, Proper Mulching Techniques",
      url: "https://extension.illinois.edu/sites/default/files/proper_mulching_techniques_infosheet.pdf",
      note: "2 to 4 in overall, 2 to 3 in for composted material and 3 to 4 in for coarse mulch, kept at least 4 in from trunks.",
    },
    {
      name: "Rutgers Cooperative Extension, Fact Sheet FS099",
      url: "https://njaes.rutgers.edu/fs099/",
      note: "Counts old and new mulch together and advises a total depth of no more than 3 in.",
    },
    {
      name: mulchBag2.sourceName,
      url: mulchBag2.sourceUrl,
      note: `Bag volume used in the table: ${formatDefault(mulchBag2.value)} cu ft.`,
    },
  ],
  related: [
    {
      href: "/mulch-calculator",
      title: "Mulch calculator",
      summary: "Any bed size and depth, with 1.5, 2, or 3 cu ft bags.",
    },
    {
      href: "/mulch-calculator/10x10",
      title: "10 x 10 mulch bed",
      summary: `${bed3.bags} bags of 2 cu ft at 3 in, with a table for 2 and 4 in.`,
    },
    {
      href: "/mulch-calculator/3x20",
      title: "3 x 20 border",
      summary: "A long foundation border, worked out in bags and yards.",
    },
  ],
};

export const guides: readonly Guide[] = [patioThickness, mulchDepth];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guideWords(guide: Guide): number {
  const text = [
    guide.lede,
    ...guide.sections.flatMap((section) => [
      section.heading,
      ...section.blocks.map((block) => (block.kind === "p" ? block.text : "")),
    ]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
