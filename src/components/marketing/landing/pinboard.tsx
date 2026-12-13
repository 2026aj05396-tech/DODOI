import { Check, Sparkles } from "lucide-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";
import { cn } from "@/lib/utils/cn";

// "Little things that make it feel like yours": notes pinned to a board of carved block-print
// stamps, one per thing dodoi does (journal, tutorials, circles and sessions, Ask dodoi, no
// public scores). Notes are dealt onto the board as it scrolls in; on hover they straighten.
// Mock-up content (entry, steps, chat) is illustrative.

const NOTE =
  "dd-scroll-deal relative shadow-hover transition-[rotate,translate,box-shadow] duration-300 ease-soft hover:rotate-0 hover:-translate-y-1.5 hover:shadow-frame";

function tilt(degrees: number): CSSProperties {
  return { rotate: `${degrees}deg`, "--deal-tilt": `${degrees * 3}deg` } as CSSProperties;
}

function Pin({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute -top-1.5 size-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--background)_0_2px,var(--selected-border)_3px)] shadow-[0_3px_4px_rgb(43_34_51/0.25)]",
        className,
      )}
    />
  );
}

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

function Overline({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-overline uppercase", className)}>{children}</p>;
}

function Step({ done, n, children }: { done?: boolean; n: number; children: string }) {
  return (
    <li className="flex items-center gap-2.5">
      {done ? (
        <span className="flex size-6 items-center justify-center rounded-full bg-mint">
          <Check aria-hidden className="size-3.5" strokeWidth={3} />
        </span>
      ) : (
        <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-meta font-bold text-background">
          {n}
        </span>
      )}
      <span className={done ? "text-muted-foreground line-through" : "font-bold"}>{children}</span>
    </li>
  );
}

export function Pinboard() {
  return (
    <section
      id="inside"
      aria-labelledby="inside-heading"
      className="scroll-mt-6 px-5 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-330">
        <h2
          id="inside-heading"
          className="dd-scroll-up max-w-225 text-[clamp(36px,4.8vw,72px)] leading-none font-bold tracking-[-0.045em]"
        >
          Little things that make it{" "}
          <span className="font-light text-link italic">feel like yours.</span>
        </h2>
        <div className="relative mt-12 overflow-hidden rounded-[28px] md:mt-14">
          <Image
            src={LANDING_PHOTOS.blockPrintStamps}
            alt=""
            fill
            sizes="(min-width: 1320px) 1224px, 100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-foreground/60" />
          <ul className="relative grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] items-start gap-7 p-7 md:gap-11 md:p-16">
            <li className={cn(NOTE, "px-6 py-7 bg-pattern-butter")} style={tilt(-3)}>
              <Pin className="left-1/2" />
              <Overline>Your journal</Overline>
              <p className="mt-2.5 text-[26px] leading-tight font-bold tracking-[-0.02em]">
                Progress entries, <span className="font-normal italic">mess included.</span>
              </p>
              <p className="mt-2.5 text-body-lg">
                Photos and notes as you go. Private until you want to share.
              </p>
            </li>

            <li className={cn(NOTE, "rounded-xs bg-background px-2.5 pt-2.5")} style={tilt(4)}>
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={LANDING_PHOTOS.punchNeedle}
                  alt="A punch needle leaf, nearly finished"
                  fill
                  sizes="(min-width: 1024px) 340px, 90vw"
                  className="object-cover"
                />
              </div>
              <div className="px-1 pt-3 pb-4">
                <p className="text-meta text-muted-foreground">Entry 3 · today</p>
                <p className="text-body-lg italic">nearly there, one more row</p>
              </div>
              <Tape className="-top-3 left-[36%] rotate-3 bg-mint" />
            </li>

            <li className={cn(NOTE, "rounded-sm bg-background p-6")} style={tilt(-2)}>
              <Tape className="-top-3 right-8 rotate-6 bg-butter" />
              <Overline className="text-muted-foreground">Step by step</Overline>
              <p className="mt-2 text-[20px] font-bold">Punch needle coaster</p>
              <ol className="mt-3.5 flex flex-col gap-2.5 text-body-lg">
                <Step done n={1}>
                  Stretch the cloth
                </Step>
                <Step done n={2}>
                  Trace the circle
                </Step>
                <Step n={3}>Fill it in, row by row</Step>
              </ol>
              <p className="mt-3 text-body text-muted-foreground italic">
                picks up where you stopped
              </p>
            </li>

            <li className={cn(NOTE, "rounded-sm px-6 py-7 bg-pattern-mint")} style={tilt(2)}>
              <Pin className="left-[22%]" />
              <Overline className="text-success">Circles &amp; sessions</Overline>
              <p className="mt-2.5 text-[26px] leading-tight font-bold tracking-[-0.02em]">
                Make things <span className="font-normal italic">together.</span>
              </p>
              <p className="mt-2.5 text-body-lg">
                Join circles for your crafts, ask for help with a photo, meet up in live sessions.
              </p>
            </li>

            <li
              className={cn(NOTE, "flex flex-col gap-2.5 rounded-lg bg-ai-surface p-5.5")}
              style={tilt(-4)}
            >
              <Overline className="flex items-center gap-2 text-plum">
                <Sparkles aria-hidden className="size-4" />
                Ask dodoi
              </Overline>
              <p className="max-w-[85%] self-end rounded-[14px_14px_4px_14px] bg-primary px-3 py-2.5 text-body">
                Why did my clay bowl crack?
              </p>
              <p className="max-w-[92%] rounded-[14px_14px_14px_4px] bg-background px-3 py-2.5 text-body">
                It probably dried unevenly. Cover it loosely so the rim and base dry together.
              </p>
              <p className="text-meta text-foreground-secondary">
                A creative companion. AI answers can be wrong.
              </p>
            </li>

            <li className={cn(NOTE, "rounded-sm px-6 py-7 bg-pattern-blush")} style={tilt(3)}>
              <Pin className="right-[20%]" />
              <p className="text-[26px] leading-tight font-bold tracking-[-0.02em]">
                No likes on show. <span className="font-normal italic">No leaderboards.</span>
              </p>
              <p className="mt-2.5 text-body-lg">
                First tries sit right next to everyone else&apos;s. Made for joy, not for scores.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
