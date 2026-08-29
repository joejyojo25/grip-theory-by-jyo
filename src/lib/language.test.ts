import { describe, expect, it } from "vitest";
import { isValidLanguage, pickInitialLanguage } from "./language";

describe("isValidLanguage", () => {
  it("accepts en and fr", () => {
    expect(isValidLanguage("en")).toBe(true);
    expect(isValidLanguage("fr")).toBe(true);
  });

  it("rejects other values", () => {
    expect(isValidLanguage("de")).toBe(false);
    expect(isValidLanguage(null)).toBe(false);
    expect(isValidLanguage(1)).toBe(false);
  });
});

describe("pickInitialLanguage", () => {
  it("uses the stored value when valid", () => {
    expect(pickInitialLanguage({ stored: "fr", navigatorLanguage: "en-GB" })).toBe("fr");
    expect(pickInitialLanguage({ stored: "en", navigatorLanguage: "fr-FR" })).toBe("en");
  });

  it("falls back to browser language matching fr", () => {
    expect(pickInitialLanguage({ stored: null, navigatorLanguage: "fr-FR" })).toBe("fr");
  });

  it("falls back to en for any non-fr browser locale", () => {
    expect(pickInitialLanguage({ stored: null, navigatorLanguage: "en-US" })).toBe("en");
    expect(pickInitialLanguage({ stored: null, navigatorLanguage: "de-DE" })).toBe("en");
    expect(pickInitialLanguage({ stored: null, navigatorLanguage: "" })).toBe("en");
  });
});
