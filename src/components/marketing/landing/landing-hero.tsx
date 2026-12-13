import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";
import { cn } from "@/lib/utils/cn";

// Landing hero (PO-approved design, 2026-12-13; UI_UX_GUIDELINES §3): the headline in bold and
// light italic with two craft photos tucked between its words, the intro and sign-up, and a taped
// polaroid collage on a soft craft-table background. Entrance plays once at first paint (§2.5):
// words rise, the photo pills and polaroids are dealt in, the underline and the collage thread
// draw, one sparkle spins in. The intro and the call to action are static. CSS only.

export const HEADLINE = "For the things you love making, and all the things you haven't tried yet.";

function delay(ms: number, extra?: CSSProperties): CSSProperties {
  return { animationDelay: `${ms}ms`, ...extra };
}

/** One headline word, rising out of a clip box padded so descenders aren't cut. */
function Word({ children, ms }: { children: string; ms: number }) {
  return (
    <span className="-mx-[0.04em] -mb-[0.14em] inline-block overflow-hidden px-[0.04em] pb-[0.14em] align-bottom">
      <span className="inline-block animate-dd-rise" style={delay(ms)}>
        {children}
      </span>
    </span>
  );
}

function Words({ text, startMs }: { text: string; startMs: number }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      <Word ms={startMs + index * 40}>{word}</Word>{" "}
    </span>
  ));
}

/** A small photo set into the headline. */
function PhotoPill({
  src,
  ms,
  tilt,
  className,
}: {
  src: string;
  ms: number;
  tilt: string;
  className: string;
}) {
  return (
    <span
      className={cn("relative inline-block animate-dd-deal overflow-hidden", className)}
      style={delay(ms, { ["--deal-tilt" as string]: tilt })}
    >
      <Image src={src} alt="" fill sizes="140px" className="object-cover" />
    </span>
  );
}

function Polaroid({
  src,
  caption,
  ratio,
  className,
  style,
  children,
}: {
  src: string;
  caption: string;
  ratio: string;
  className: string;
  style: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute animate-dd-deal rounded-xs bg-background px-2.5 pt-2.5 shadow-frame transition-[rotate,translate,box-shadow] duration-300 ease-soft hover:-translate-y-1.5 hover:rotate-0",
        className,
      )}
      style={style}
    >
      <div className={cn("relative w-full", ratio)}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 280px, 50vw"
          className="object-cover"
        />
      </div>
      <p className="px-1 pt-2.5 pb-3.5 text-[clamp(13px,1.1vw,15px)] text-foreground-secondary italic">
        {caption}
      </p>
      {children}
    </div>
  );
}

/** Washi tape strip in a craft accent. */
function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute h-6.5 w-23 bg-[repeating-linear-gradient(45deg,rgb(255_255_255/0.5)_0_5px,transparent_5px_11px)] opacity-90",
        className,
      )}
    />
  );
}

/** A red map pin. */
function Pin({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute size-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--background)_0_2px,var(--selected-border)_3px)] shadow-[0_3px_4px_rgb(43_34_51/0.25)]",
        className,
      )}
    />
  );
}

function Collage() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[5/6] w-full max-w-140 min-w-0 flex-[1_1_420px]"
    >
      <Polaroid
        src={LANDING_PHOTOS.sketchbook}
        caption="sunday sketchbook"
        ratio="aspect-[4/5]"
        className="top-[3%] left-[4%] z-[1] w-1/2 rotate-[-7deg]"
        style={delay(260, { ["--deal-tilt" as string]: "-12deg" })}
      >
        <Tape className="-top-3 left-[34%] rotate-[-4deg] bg-lavender" />
      </Polaroid>
      <Polaroid
        src={LANDING_PHOTOS.watercolour}
        caption="first florals"
        ratio="aspect-[4/5]"
        className="top-0 right-[2%] z-[2] w-[44%] rotate-6"
        style={delay(380, { ["--deal-tilt" as string]: "10deg" })}
      >
        <Pin className="-top-1.5 left-[46%]" />
      </Polaroid>
      <Polaroid
        src={LANDING_PHOTOS.clay}
        caption="wobbly, and mine"
        ratio="aspect-square"
        className="right-[10%] bottom-[4%] z-[2] w-[48%] rotate-[-3deg]"
        style={delay(500, { ["--deal-tilt" as string]: "-7deg" })}
      >
        <Tape className="top-4.5 -right-4.5 rotate-[38deg] bg-blush" />
      </Polaroid>
      <div
        className="absolute bottom-[1%] left-[2%] z-[2] flex aspect-square w-[34%] animate-dd-deal flex-col justify-between p-[clamp(12px,1.4vw,18px)] shadow-hover bg-pattern-butter"
        style={delay(620, { rotate: "4deg", ["--deal-tilt" as string]: "6deg" })}
      >
        <span className="text-overline uppercase">Today</span>
        <span className="text-[clamp(15px,1.6vw,22px)] leading-tight italic">
          try punch needle, maybe?
        </span>
      </div>
      {/* The coral thread draws itself through the collage. */}
      <svg
        viewBox="0 0 500 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[3] size-full overflow-visible"
      >
        <path
          d="M-40 470C40 420 60 330 140 340S250 450 300 380 290 220 380 200 470 120 520 60"
          pathLength={1}
          strokeDasharray={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          className="animate-dd-draw text-selected-border"
          style={delay(1100)}
        />
      </svg>
    </div>
  );
}

export function LandingHero() {
  return (
    <div className="relative">
      <HeroBackground />
      <section
        id="top"
        aria-label="Welcome to dodoi"
        className="relative mx-auto flex w-full max-w-330 flex-wrap items-center gap-10 px-5 pt-28 pb-20 md:px-12 md:pt-32 md:pb-24"
      >
        <div className="min-w-0 flex-[1.3_1_560px]">
          <h1 className="text-[clamp(44px,6.2vw,92px)] leading-[1.02] font-bold tracking-[-0.045em] text-foreground">
            <span className="sr-only">{HEADLINE}</span>
            <span aria-hidden>
              <Words text="For the things" startMs={100} />
              <PhotoPill
                src={LANDING_PHOTOS.crochet}
                ms={520}
                tilt="-12deg"
                className="h-[0.78em] w-[1.5em] rotate-[-3deg] rounded-full align-[-0.06em]"
              />{" "}
              <Words text="you love making," startMs={220} />
              <span className="font-light tracking-[-0.03em] italic">
                <Words text="and all the things" startMs={340} />
                <PhotoPill
                  src={LANDING_PHOTOS.embroideryBlossom}
                  ms={640}
                  tilt="14deg"
                  className="size-[0.9em] rounded-full align-[-0.1em] shadow-[0_0_0_4px_var(--color-butter)]"
                />{" "}
                <Words text="you haven't" startMs={500} />
              </span>
              <span className="relative inline-block whitespace-nowrap text-link">
                <Word ms={580}>tried</Word> <Word ms={620}>yet.</Word>
                <svg
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-[0.12em] -left-[2%] h-[0.24em] w-[104%] animate-dd-wipe overflow-visible text-primary"
                  style={delay(950)}
                >
                  <path
                    d="M3 9C30 3 50 12 80 7S130 2 160 8 188 7 197 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={5}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <svg
                  viewBox="0 0 24 24"
                  className="absolute -top-[0.18em] -right-[0.55em] size-[0.42em] animate-dd-spin fill-butter-strong"
                  style={delay(1600)}
                >
                  <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" />
                </svg>
              </span>
            </span>
          </h1>
          <div className="mt-9 flex flex-wrap items-end gap-7">
            <p className="max-w-105 min-w-0 flex-[1_1_300px] text-body-lg-web text-foreground-secondary">
              A cosy corner of the internet to find ideas, try a new craft, keep a journal of what
              you make and learn alongside other makers.
            </p>
            {/* The call to action is static: visible and usable from the first frame. */}
            <div className="flex flex-col gap-2.5">
              <GoogleSignInButton returnTo="/" className="h-14 w-auto px-7 text-control-xl" />
              <p className="text-center text-body text-foreground-secondary">
                or{" "}
                <Link
                  href="/sign-up"
                  className="font-bold text-foreground underline-offset-2 hover:underline"
                >
                  sign up with email
                </Link>
              </p>
            </div>
          </div>
        </div>
        <Collage />
      </section>
    </div>
  );
}

/** Soft craft-table photo behind the header and hero, washed with paper for legibility. */
/** Turns a density `srcSet` from `getImageProps` into a CSS `image-set()` (Next.js image docs). */
function imageSet(srcSet = ""): string {
  const candidates = srcSet
    .split(", ")
    .map((candidate) => {
      const [url, density] = candidate.split(" ");
      return `url("${url}") ${density}`;
    })
    .join(", ");
  return `image-set(${candidates})`;
}

// The craft-table photo is a desktop-only background (from 1024px, where it shows beside the
// copy). Below that it would sit under an 88% paper wash, so it is not fetched at all: a CSS
// background on a `display: none` element is never requested. Keeps the phone LCP path to
// the HTML, fonts and scripts (Lighthouse pass, 2026-12-13).
function HeroBackground() {
  const {
    props: { srcSet },
  } = getImageProps({ src: LANDING_PHOTOS.craftTable, alt: "", width: 1600, height: 950 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 hidden bg-cover bg-center lg:block"
        style={{ backgroundImage: imageSet(srcSet) }}
      />
      <div className="absolute inset-0 lg:bg-linear-to-r lg:from-background lg:via-background/95 lg:via-38% lg:to-background/40" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
