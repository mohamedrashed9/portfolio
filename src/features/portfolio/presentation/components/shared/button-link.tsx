import type { ReactNode } from "react";

type ButtonLinkVariant = "primary" | "secondary" | "ghost-night";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  download?: boolean;
  external?: boolean;
}

const variantClasses: Record<ButtonLinkVariant, string> = {
  primary: "bg-ink text-surface",
  secondary: "border border-line bg-surface text-ink",
  "ghost-night": "border border-night-line text-on-night",
};

/** A link styled as a button; used for every call to action on the page. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  download = false,
  external = false,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`text-label inline-flex h-11 items-center gap-2 hover-lift rounded-full px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variantClasses[variant]}`}
    >
      {children}
    </a>
  );
}
