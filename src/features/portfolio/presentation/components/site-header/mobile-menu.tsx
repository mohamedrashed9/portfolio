"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "../../i18n/ui-copy";
import { ButtonLink } from "../shared/button-link";

interface MobileMenuProps {
  items: NavItem[];
  cvUrl: string;
  labels: { menu: string; open: string; close: string; downloadCv: string };
}

/** Menu button for small screens: opens a panel with the section links and the CV, and closes on pick or Escape. */
export function MobileMenu({ items, cvUrl, labels }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    /** Closes the menu when Escape is pressed anywhere on the page. */
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? labels.close : labels.open}
        onClick={() => setIsOpen((open) => !open)}
        className="flex size-10 items-center justify-center rounded-full border border-night-line text-on-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-5" aria-hidden>
          {isOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label={labels.menu}
          className="absolute inset-x-0 top-16 border-b border-night-line bg-night px-5 pb-6 sm:px-8"
        >
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href} className="border-b border-night-line">
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lead block py-4 text-on-night"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ButtonLink href={cvUrl} variant="ghost-night" download>
              {labels.downloadCv}
            </ButtonLink>
          </div>
        </nav>
      )}
    </div>
  );
}
