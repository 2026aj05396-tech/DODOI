import type { Metadata } from "next";

import { CraftWall } from "@/components/marketing/landing/craft-wall";
import { LandingClose, LandingFooter } from "@/components/marketing/landing/landing-close";
import { LandingHeader } from "@/components/marketing/landing/landing-header";
import { LandingHero } from "@/components/marketing/landing/landing-hero";
import { PhotoBand } from "@/components/marketing/landing/photo-band";
import { Pinboard } from "@/components/marketing/landing/pinboard";
import { ThreadSteps } from "@/components/marketing/landing/thread-steps";
import { OPEN_GRAPH_DEFAULTS, TWITTER_DEFAULTS } from "@/lib/constants/share-metadata";

const TITLE = "dodoi · For the things you love making";
const DESCRIPTION =
  "Find ideas, try new crafts and share what you make. Beginners welcome. No experience needed.";

// The share image comes from opengraph-image.tsx in this folder.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, title: TITLE, description: DESCRIPTION, url: "/" },
  twitter: { ...TWITTER_DEFAULTS, title: TITLE, description: DESCRIPTION },
};

// Signed-out landing (PO-approved mood-board design, 2026-12-13; UI_UX_GUIDELINES §3): one
// responsive page for every width, replacing the separate Welcome 1a / Landing 2a layouts.
// Hero collage on a craft-table photo · craft wall · pottery photo band · "Follow the thread" ·
// pinboard · closing call to action · footer. Server-rendered; motion is CSS only (§2.5).
export default function WelcomePage() {
  return (
    <div className="relative overflow-x-clip">
      <LandingHeader />
      <main id="main">
        <LandingHero />
        <div aria-hidden className="mx-auto max-w-330 px-5 md:px-12">
          <div className="border-t-2 border-dashed border-link/40" />
        </div>
        <CraftWall />
        <PhotoBand />
        <ThreadSteps />
        <Pinboard />
        <LandingClose />
      </main>
      <LandingFooter />
    </div>
  );
}
