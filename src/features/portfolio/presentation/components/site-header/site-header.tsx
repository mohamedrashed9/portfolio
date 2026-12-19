import type { Locale } from "../../../domain/entities/locale";
import { getUiCopy } from "../../i18n/ui-copy";
import { ButtonLink } from "../shared/button-link";
import { CodeMark } from "./code-mark";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";

interface SiteHeaderProps {
  name: string;
  cvUrl: string;
  locale: Locale;
}

/** Sticky top bar with the code logo, section links, the language switch and the CV download. */
export function SiteHeader({ name, cvUrl, locale }: SiteHeaderProps) {
  const copy = getUiCopy(locale);

  return (
    <header className="sticky top-0 z-20 border-b border-night-line bg-night">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-night-line text-on-night transition-transform duration-200 group-hover:scale-110">
            <CodeMark className="size-5" />
          </span>
          <span className="text-body truncate tracking-tight text-on-night sm:text-lead font-normal">{name}</span>
        </a>
        <nav aria-label={copy.navLabel} className="hidden items-center gap-8 md:flex">
          {copy.nav.map((item) => (
            <a key={item.href} href={item.href} className="text-label link-underline text-on-night-muted">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4 md:gap-6">
          <LanguageSwitch target={copy.languageSwitch} />
          <div className="hidden md:block">
            <ButtonLink href={cvUrl} variant="ghost-night" download>
              {copy.downloadCv}
            </ButtonLink>
          </div>
          <MobileMenu
            items={copy.nav}
            cvUrl={cvUrl}
            labels={{ menu: copy.menuLabel, open: copy.openMenu, close: copy.closeMenu, downloadCv: copy.downloadCv }}
          />
        </div>
      </div>
    </header>
  );
}
