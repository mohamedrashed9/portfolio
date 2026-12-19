import type { UiCopy } from "../../i18n/ui-copy";

interface LanguageSwitchProps {
  target: UiCopy["languageSwitch"];
}

/** Link to the same page in the other language, labelled in that language. */
export function LanguageSwitch({ target }: LanguageSwitchProps) {
  return (
    <a
      href={target.href}
      lang={target.locale}
      hrefLang={target.locale}
      className="text-label link-underline whitespace-nowrap text-on-night"
    >
      {target.label}
    </a>
  );
}
