import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import WelcomePage from "./page";

describe("WelcomePage", () => {
  // One responsive page for every width (mood-board landing, 2026-12-13).
  it("renders one headline and the same ways in at the top and the close", () => {
    render(<WelcomePage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "For the things you love making, and all the things you haven't tried yet.",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Continue with Google" })).toHaveLength(2);
    const emailLinks = screen.getAllByRole("link", { name: /sign up with email/i });
    expect(emailLinks).toHaveLength(2);
    for (const link of emailLinks) expect(link).toHaveAttribute("href", "/sign-up");
    for (const link of screen.getAllByRole("link", { name: "Log in" })) {
      expect(link).toHaveAttribute("href", "/sign-in");
    }
    for (const link of screen.getAllByRole("link", { name: "Join free" })) {
      expect(link).toHaveAttribute("href", "/sign-up");
    }
  });

  it("has an in-page nav to each section and a footer with Explore", () => {
    render(<WelcomePage />);

    const nav = screen.getByRole("navigation", { name: "On this page" });
    for (const [name, id] of [
      ["Crafts", "crafts"],
      ["How it works", "how-it-works"],
      ["Inside dodoi", "inside"],
    ] as const) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", `#${id}`);
      expect(document.getElementById(id)).not.toBeNull();
    }
    const footer = screen.getByRole("navigation", { name: "Footer" });
    expect(within(footer).getByRole("link", { name: "Explore" })).toHaveAttribute(
      "href",
      "/explore",
    );
  });

  it("names only real dodoi crafts and keeps the AI caveat", () => {
    render(<WelcomePage />);

    const chips = screen.getByRole("list", { name: "More crafts on dodoi" });
    expect(within(chips).getByText("Lippan art")).toBeInTheDocument();
    expect(screen.getByText(/AI answers can be wrong/)).toBeInTheDocument();
  });
});
