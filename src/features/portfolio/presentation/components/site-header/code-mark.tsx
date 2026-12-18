interface CodeMarkProps {
  className?: string;
}

/** The "</>" logo mark, drawn with the current text color so it follows the theme. */
export function CodeMark({ className }: CodeMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      className={className}
      aria-hidden
    >
      <path d="M8 6.5 2.75 12 8 17.5" />
      <path d="M16 6.5 21.25 12 16 17.5" />
      <path d="M13.75 4.5 10.25 19.5" />
    </svg>
  );
}
