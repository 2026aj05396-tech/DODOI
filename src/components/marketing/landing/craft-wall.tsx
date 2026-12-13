import Image from "next/image";
import type { CSSProperties } from "react";

import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";
import { cn } from "@/lib/utils/cn";

// "Forty-odd crafts, one cosy corner." A wall of tilted polaroids dealt in as it scrolls into
// view, then chips for more crafts. Names are real dodoi skills (prisma/seed/skills.json).

type WallPhoto = {
  src: string;
  craft: string;
  note: string;
  ratio: string;
  /** Resting tilt in degrees. */
  tilt: number;
  /** Offset from the top of the row, so the wall looks hand-pinned. */
  drop: string;
};

const WALL: WallPhoto[] = [
  {
    src: LANDING_PHOTOS.crochet,
    craft: "Crochet",
    note: "granny squares",
    ratio: "aspect-[4/5]",
    tilt: -4,
    drop: "md:mt-0",
  },
  {
    src: LANDING_PHOTOS.embroideryRose,
    craft: "Embroidery",
    note: "a yellow rose",
    ratio: "aspect-[3/4]",
    tilt: 3,
    drop: "md:mt-14",
  },
  {
    src: LANDING_PHOTOS.madhubani,
    craft: "Madhubani",
    note: "folk colour",
    ratio: "aspect-[4/3]",
    tilt: -2,
    drop: "md:mt-3.5",
  },
  {
    src: LANDING_PHOTOS.potteryWheel,
    craft: "Pottery",
    note: "on the wheel",
    ratio: "aspect-[4/5]",
    tilt: 4,
    drop: "md:mt-16",
  },
  {
    src: LANDING_PHOTOS.knitting,
    craft: "Knitting",
    note: "one row more",
    ratio: "aspect-square",
    tilt: -3,
    drop: "md:mt-2",
  },
  {
    src: LANDING_PHOTOS.blockPrintStamps,
    craft: "Block printing",
    note: "carved by hand",
    ratio: "aspect-square",
    tilt: 3,
    drop: "md:mt-10",
  },
  {
    src: LANDING_PHOTOS.rangoli,
    craft: "Rangoli",
    note: "festival floors",
    ratio: "aspect-[4/3]",
    tilt: -4,
    drop: "md:mt-18",
  },
  {
    src: LANDING_PHOTOS.calligraphy,
    craft: "Calligraphy",
    note: "slow letters",
    ratio: "aspect-square",
    tilt: 2,
    drop: "md:mt-4.5",
  },
  {
    src: LANDING_PHOTOS.watercolour,
    craft: "Watercolour",
    note: "loose florals",
    ratio: "aspect-[3/4]",
    tilt: -2,
    drop: "md:mt-12",
  },
  {
    src: LANDING_PHOTOS.punchNeedle,
    craft: "Punch needle",
    note: "under an hour",
    ratio: "aspect-square",
    tilt: 4,
    drop: "md:mt-1.5",
  },
];

const MORE_CRAFTS = [
  "Mandala art",
  "Origami",
  "Lippan art",
  "Journaling",
  "Polymer clay",
  "Macramé",
  "Warli art",
  "Candle making",
  "Bookbinding",
  "Hand lettering",
  "Amigurumi",
  "and lots more",
];

const CHIP_PATTERNS = [
  "bg-pattern-butter",
  "bg-pattern-blush",
  "bg-pattern-lavender",
  "bg-pattern-mint",
  "bg-pattern-sky",
];

export function CraftWall() {
  return (
    <section id="crafts" className="scroll-mt-6 py-20 md:py-26">
      <div className="mx-auto flex max-w-330 flex-wrap items-end justify-between gap-5 px-5 md:px-12">
        <h2 className="dd-scroll-up text-[clamp(38px,4.8vw,72px)] leading-none font-bold tracking-[-0.045em]">
          Forty-odd crafts,
          <br />
          <span className="font-light text-link italic">one cosy corner.</span>
        </h2>
        <p className="dd-scroll-up max-w-90 text-body-lg-web text-foreground-secondary">
          Pick the ones you love and the ones you&apos;ve always wondered about. Your feed mixes
          both.
        </p>
      </div>
      <ul className="mt-12 flex flex-wrap items-start justify-center gap-x-4 gap-y-8 px-5 md:mt-16 md:gap-x-7 md:px-12">
        {WALL.map((photo) => (
          <li
            key={photo.craft}
            className={cn(
              "dd-scroll-deal w-[calc(50%-0.5rem)] max-w-52.5 rounded-xs bg-background px-2.5 pt-2.5 shadow-frame transition-[rotate,translate,box-shadow] duration-300 ease-soft hover:-translate-y-1.5 hover:rotate-0 sm:w-52.5",
              photo.drop,
            )}
            style={
              {
                rotate: `${photo.tilt}deg`,
                "--deal-tilt": `${photo.tilt * 3}deg`,
              } as CSSProperties
            }
          >
            <div className={cn("relative w-full", photo.ratio)}>
              <Image
                src={photo.src}
                alt={`${photo.craft}: ${photo.note}`}
                fill
                sizes="(min-width: 640px) 210px, 45vw"
                className="object-cover"
              />
            </div>
            <p className="flex items-baseline justify-between gap-2 px-0.5 pt-2.5 pb-3.5">
              <span className="text-body font-bold">{photo.craft}</span>
              <span className="text-meta text-muted-foreground italic">{photo.note}</span>
            </p>
          </li>
        ))}
      </ul>
      <ul
        aria-label="More crafts on dodoi"
        className="mx-auto mt-14 flex max-w-275 flex-wrap justify-center gap-2.5 px-5 md:px-12"
      >
        {MORE_CRAFTS.map((craft, index) => (
          <li
            key={craft}
            className="dd-scroll-up inline-flex h-11 items-center gap-2.5 rounded-full border-control border-border-strong bg-background pr-4.5 pl-3 text-body-lg font-medium"
          >
            <span aria-hidden className={cn("size-4.5 rounded-full", CHIP_PATTERNS[index % 5])} />
            {craft}
          </li>
        ))}
      </ul>
    </section>
  );
}
