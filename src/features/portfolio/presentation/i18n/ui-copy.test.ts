import { describe, expect, it } from "vitest";
import { getUiCopy } from "./ui-copy";

describe("hero facts", () => {
  it.each(["en", "ar", "ru"] as const)("list Russian next to English and Arabic in %s", (locale) => {
    const facts = getUiCopy(locale).hero.facts;
    const languageFact = facts.find((fact) => fact.value.startsWith("EN"));

    expect(languageFact?.value).toMatch(/^EN\W+AR\W+RU$/);
    expect(languageFact?.label).not.toMatch(/bilingual|بلغتين|двуязычн/i);
  });
});

describe("work section title", () => {
  it.each([
    { locale: "en" as const, three: /three languages/ },
    { locale: "ar" as const, three: /تلات لغات/ },
    { locale: "ru" as const, three: /трёх языках/ },
  ])("says three languages in $locale", ({ locale, three }) => {
    expect(getUiCopy(locale).work.title).toMatch(three);
  });
});
