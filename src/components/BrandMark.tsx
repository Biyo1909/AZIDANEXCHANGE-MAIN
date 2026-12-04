import Link from "next/link";

export function BrandMark({
  size = "md",
  showText = true,
  href = "/",
}: {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  href?: string | null;
}) {
  const mark = size === "sm" ? 26 : size === "lg" ? 38 : 32;
  const title =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-[13px]" : "text-[15px]";

  const content = (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="20" cy="20" r="18.5" stroke="var(--accent)" strokeOpacity="0.5" />
        <path
          d="M20 7.5 31.5 31h-4.6L20 16.4 13.1 31H8.5L20 7.5Z"
          fill="var(--accent)"
        />
        <path d="m20 23.4 3.1 7.6h-6.2l3.1-7.6Z" fill="var(--bg)" opacity="0.85" />
      </svg>
      {showText && (
        <span className={`${title} flex flex-col leading-none`}>
          <span
            className="font-semibold uppercase tracking-[0.24em]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Azidan
          </span>
          <span className="mt-1 text-[0.5em] font-medium tracking-[0.42em] text-[var(--muted)]">
            EXCHANGE
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return content;
  return (
    <Link
      href={href}
      aria-label="AZIDAN EXCHANGE home"
      className="inline-flex rounded-lg transition-opacity hover:opacity-75"
    >
      {content}
    </Link>
  );
}
