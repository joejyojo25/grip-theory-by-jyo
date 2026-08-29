import { describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "./LanguageContext";
import { useLanguage } from "./useLanguage";

function Probe() {
  const { language, setLanguage } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <button onClick={() => setLanguage(language === "en" ? "fr" : "en")}>toggle</button>
    </div>
  );
}

function renderProbe(stored?: string) {
  if (stored) {
    window.localStorage.setItem("grip-theory-language", stored);
  } else {
    window.localStorage.removeItem("grip-theory-language");
  }
  return render(
    <LanguageProvider>
      <Probe />
    </LanguageProvider>,
  );
}

describe("LanguageProvider", () => {
  it("uses the persisted language from localStorage", () => {
    renderProbe("fr");
    expect(screen.getByTestId("lang")).toHaveTextContent("fr");
  });

  it("defaults to the browser language when nothing is stored", () => {
    renderProbe();
    expect(screen.getByTestId("lang")).toHaveTextContent(/^(en|fr)$/);
  });

  it("persists the new language after toggling", async () => {
    renderProbe("en");
    const user = userEvent.setup();
    await act(async () => {
      await user.click(screen.getByRole("button", { name: /toggle/i }));
    });
    expect(screen.getByTestId("lang")).toHaveTextContent("fr");
    expect(window.localStorage.getItem("grip-theory-language")).toBe("fr");
  });
});
