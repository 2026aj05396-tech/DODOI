import Image from "next/image";

import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";

// Full-width photo band: hands at the pottery wheel with "Progress over perfection" (product
// principle PP-3). The photo settles from a slight zoom as it scrolls past; it never loops.

export function PhotoBand() {
  return (
    <section
      aria-labelledby="progress-heading"
      className="relative flex h-[clamp(420px,44vw,640px)] items-end overflow-hidden"
    >
      <div aria-hidden className="dd-scroll-zoom absolute inset-0">
        <Image
          src={LANDING_PHOTOS.potteryWheelWide}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-foreground/15 to-foreground/60" />
      </div>
      <div className="relative mx-auto flex w-full max-w-330 flex-wrap items-end justify-between gap-6 px-5 pb-10 text-inverse-foreground md:px-12 md:pb-18">
        <h2
          id="progress-heading"
          className="dd-scroll-up text-[clamp(44px,7vw,112px)] leading-[0.95] font-bold tracking-[-0.05em] [text-shadow:0_2px_24px_rgb(43_34_51/0.35)]"
        >
          Progress
          <br />
          <span className="font-light italic">over perfection.</span>
        </h2>
        <p className="dd-scroll-up max-w-85 text-body-lg-web [text-shadow:0_1px_12px_rgb(43_34_51/0.5)]">
          Works in progress, wobbly first tries and happy accidents all belong here. Nobody is
          keeping score.
        </p>
      </div>
    </section>
  );
}
