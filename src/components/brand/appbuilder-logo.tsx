import { cn } from "@/lib/utils";

/**
 * Props for {@link AppbuilderLogo}.
 *
 * @property className - Extra classes applied to the wrapper.
 * @property showWordmark - Whether to render the "Appbuilder" text next to the mark.
 */
type AppbuilderLogoProps = {
  className?: string;
  showWordmark?: boolean;
};

/**
 * The standalone Appbuilder glyph (SVG mark) without the wordmark.
 *
 * Inherits color via `currentColor` so it adapts to the surrounding text color.
 *
 * @param className - Extra classes applied to the `<svg>` element.
 */
function AppbuilderMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 48"
      fill="none"
      aria-hidden
      className={cn("shrink-0", className)}
    >
      <rect
        x="8.5"
        y="4"
        width="27"
        height="40"
        rx="13.5"
        stroke="currentColor"
        strokeWidth="5"
        fill="none"
      />
      <path
        fill="currentColor"
        d="M10.8 38.2C10.8 32.5 13.8 26.5 19.5 24.8C16.2 29.2 13.2 34.2 10.8 38.2Z"
      />
    </svg>
  );
}

/**
 * The Appbuilder brand logo: the glyph mark plus an optional "Appbuilder" wordmark.
 *
 * @param props - See {@link AppbuilderLogoProps}.
 */
export function AppbuilderLogo({
  className,
  showWordmark = true,
}: AppbuilderLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <AppbuilderMark className="h-7 w-auto" />
      {showWordmark ? (
        <span className="text-base font-semibold tracking-tight">Appbuilder</span>
      ) : null}
    </span>
  );
}

export { AppbuilderMark };