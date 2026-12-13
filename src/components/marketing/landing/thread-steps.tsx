import Image from "next/image";

import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";
import { cn } from "@/lib/utils/cn";

// "Follow the thread": dodoi's core journey (PRODUCT_REQUIREMENTS §1) on lavender gingham. A brick
// thread draws down the page as the section scrolls past and each step fades up as it arrives.
// Phones: the thread runs down the left past each number. From 768px the steps alternate sides
// around a centred thread.

const STEPS = [
  {
    src: LANDING_PHOTOS.madhubani,
    title: "Discover",
    text: "Scroll ideas across crafts, old favourites and ones you've never heard of.",
  },
  {
    src: LANDING_PHOTOS.yarnFlatlay,
    title: "Save",
    text: "Keep what catches your eye in your own collections.",
  },
  {
    src: LANDING_PHOTOS.embroideryLinen,
    title: "Learn how",
    text: "Follow step-by-step tutorials at your own pace.",
  },
  {
    src: LANDING_PHOTOS.potteryWheel,
    title: "Make",
    text: "Journal your progress with photos as you go.",
  },
  {
    src: LANDING_PHOTOS.embroideryRose,
    title: "Share",
    text: "Post what you made, and inspire the next curious person.",
  },
];

export function ThreadSteps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative py-20 bg-pattern-lavender md:py-28"
    >
      <div className="mx-auto max-w-275 px-5 text-center md:px-12">
        <span className="dd-scroll-up inline-block rounded-full bg-background px-3.5 py-1.5 text-overline text-plum uppercase">
          Follow the thread
        </span>
        <h2
          id="how-it-works-heading"
          className="dd-scroll-up mt-4.5 text-[clamp(36px,4.8vw,72px)] leading-none font-bold tracking-[-0.045em]"
        >
          From <span className="font-light italic">“ooh, what&apos;s that?”</span>
          <br />
          to something you made.
        </h2>
      </div>
      <div className="relative mx-auto mt-14 max-w-250 px-5 md:mt-18 md:px-12">
        <ol className="relative flex flex-col gap-10 md:gap-14">
          <svg
            aria-hidden
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="dd-scroll-thread pointer-events-none absolute top-0 left-0 h-full w-14 md:left-1/2 md:w-30 md:-translate-x-1/2"
          >
            <path
              d="M50 0C90 90 10 160 50 250S90 410 50 500 10 660 50 750 90 910 50 1000"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="text-link"
            />
          </svg>
          {STEPS.map((step, index) => {
            const flipped = index % 2 === 1;
            return (
              <li
                key={step.title}
                className={cn(
                  "dd-scroll-up relative flex items-center gap-4 md:gap-10",
                  flipped && "md:flex-row-reverse",
                )}
              >
                <div
                  className={cn(
                    "order-2 shrink-0 md:order-none md:flex md:flex-1",
                    flipped ? "md:justify-start" : "md:justify-end",
                  )}
                >
                  <div
                    className="w-24 rounded-xs bg-background px-2 pt-2 pb-4 shadow-frame transition-[rotate,translate] duration-300 ease-soft hover:-translate-y-1.5 hover:rotate-0 md:w-52.5 md:px-2.5 md:pt-2.5 md:pb-5"
                    style={{ rotate: flipped ? "4deg" : "-4deg" }}
                  >
                    <div className="relative aspect-square w-full">
                      <Image
                        src={step.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 210px, 96px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
                <span className="order-1 flex size-14 shrink-0 items-center justify-center rounded-full bg-background text-[24px] text-link italic shadow-[0_0_0_2px_var(--color-link)] md:order-none">
                  {index + 1}
                </span>
                <div
                  className={cn("order-3 min-w-0 flex-1 md:order-none", flipped && "md:text-right")}
                >
                  <h3 className="text-[clamp(22px,2.6vw,36px)] font-bold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-body-lg text-foreground-secondary">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
