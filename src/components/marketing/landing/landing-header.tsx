import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";

// Landing top bar, laid over the hero's photo: wordmark, in-page links (from 768px), Log in and
// Join free.

const SECTIONS = [
  { label: "Crafts", href: "#crafts" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Inside dodoi", href: "#inside" },
];

export function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-330 items-center justify-between gap-4 px-5 py-5 md:px-12">
      <Wordmark />
      <nav aria-label="On this page" className="hidden gap-8 text-body-lg md:flex">
        {SECTIONS.map((section) => (
          <a key={section.href} href={section.href} className="rounded-sm hover:underline">
            {section.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <Link href="/sign-in" className="rounded-sm font-bold text-foreground hover:underline">
          Log in
        </Link>
        <Button asChild variant="inverse">
          <Link href="/sign-up">Join free</Link>
        </Button>
      </div>
    </header>
  );
}
