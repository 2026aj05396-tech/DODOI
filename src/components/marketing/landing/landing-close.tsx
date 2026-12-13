import Image from "next/image";
import Link from "next/link";

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { LANDING_PHOTOS } from "@/components/marketing/landing/photos";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";

// Closing call to action on soft white yarn, then the footer with a stitched seam.

export function LandingClose() {
  return (
    <section
      aria-labelledby="close-heading"
      className="relative overflow-hidden px-5 py-24 text-center md:px-12 md:py-32"
    >
      <Image src={LANDING_PHOTOS.yarnWhite} alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-background/85" />
      <div className="relative mx-auto max-w-250">
        <div
          aria-hidden
          className="dd-scroll-deal relative mx-auto aspect-square w-[clamp(150px,16vw,210px)] overflow-hidden rounded-full shadow-[0_0_0_10px_var(--color-butter),0_0_0_12px_var(--color-butter-strong),0_18px_40px_rgb(110_60_40/0.2)]"
          style={{ ["--deal-tilt" as string]: "-20deg" }}
        >
          <Image src={LANDING_PHOTOS.knitting} alt="" fill sizes="210px" className="object-cover" />
        </div>
        <h2
          id="close-heading"
          className="dd-scroll-up mt-11 text-[clamp(48px,7vw,112px)] leading-[0.98] font-bold tracking-[-0.05em]"
        >
          <span className="font-light italic">What will you</span>
          <br />
          make first?
        </h2>
        <p className="dd-scroll-up mx-auto mt-5.5 max-w-115 text-body-lg-web text-foreground-secondary">
          Free to join. Pick a few crafts and your feed is ready in a minute. For makers 18 and
          over.
        </p>
        <div className="dd-scroll-up mt-8 flex flex-wrap justify-center gap-3">
          <GoogleSignInButton returnTo="/" className="h-14 w-auto px-7 text-control-xl" />
          <Button asChild variant="outline" size="xl" className="bg-background">
            <Link href="/sign-up">Sign up with email</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="mx-auto max-w-330 px-5 py-9 md:px-12">
      <div className="flex flex-wrap items-center justify-between gap-4.5 border-t-2 border-dashed border-link/40 pt-7">
        <Wordmark />
        <p className="text-muted-foreground italic">for the things you love making</p>
        <nav aria-label="Footer" className="flex gap-5.5 text-body text-foreground-secondary">
          <Link href="/explore" className="hover:underline">
            Explore
          </Link>
          <Link href="/sign-in" className="hover:underline">
            Log in
          </Link>
          <Link href="/sign-up" className="hover:underline">
            Join free
          </Link>
        </nav>
      </div>
    </footer>
  );
}
