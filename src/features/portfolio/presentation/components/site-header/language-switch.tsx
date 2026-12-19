import type { Locale } from "../../../domain/entities/locale";
import { languageOptions } from "../../i18n/ui-copy";

interface LanguageSwitchProps {
  current: Locale;
}

/** Links to the page in every other language: full names on wider screens, short codes on phones. */
export function LanguageSwitch({ current }: LanguageSwitchProps) {
  return (
    <ul className="flex items-center gap-3 sm:gap-5">
      {languageOptions
        .filter((option) => option.locale !== current)
        .map((option) => (
          <li key={option.locale}>
            <a
              href={option.href}
              lang={option.locale}
              hrefLang={option.locale}
              aria-label={option.name}
              className="text-label link-underline whitespace-nowrap text-on-night"
            >
              <span className="hidden sm:inline" aria-hidden>
                {option.name}
              </span>
              <span className="sm:hidden" aria-hidden>
                {option.code}
              </span>
            </a>
          </li>
        ))}
    </ul>
  );
}
