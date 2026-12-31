/**
 * Inline replacement for the U+2197 character, which phones draw as a color
 * emoji. Sized in em and set on the baseline so it sits in a line of text
 * exactly like the character did.
 */
export function ArrowOut() {
  return (
    <svg
      viewBox="0 0 732 580"
      width="0.732em"
      height="0.58em"
      fill="none"
      stroke="currentColor"
      strokeWidth={60}
      className="inline align-baseline"
      aria-hidden
    >
      <path d="M127 531 595 63M405 59H599V253" />
    </svg>
  );
}
