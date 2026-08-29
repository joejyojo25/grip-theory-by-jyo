import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../context/LanguageContext";
import Home from "./Home";
import { postsByLanguage } from "../content";

function renderHome(initialEntries: string) {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[initialEntries]}>
        <Home />
      </MemoryRouter>
    </LanguageProvider>,
  );
}

describe("Home", () => {
  it("renders the journal filter buttons", () => {
    renderHome("/");
    expect(screen.getByRole("button", { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /places/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /practice/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /gear/i })).toBeInTheDocument();
  });

  it("renders story cards for every published post by default", () => {
    renderHome("/");
    expect(screen.getAllByRole("article")).toHaveLength(postsByLanguage.en.length);
  });

  it("filters stories by the category in the URL", () => {
    renderHome("/?category=gear");
    const gearTitles = postsByLanguage.en
      .filter((p) => p.category === "gear")
      .map((p) => p.title);
    const otherTitles = postsByLanguage.en
      .filter((p) => p.category !== "gear")
      .map((p) => p.title);

    for (const title of gearTitles) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    for (const title of otherTitles) {
      expect(screen.queryByText(title)).not.toBeInTheDocument();
    }
  });

  it("marks the active filter button via aria-pressed", () => {
    renderHome("/?category=places");
    expect(screen.getByRole("button", { name: /places/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: /all/i })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});
