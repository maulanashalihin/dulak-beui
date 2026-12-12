import { Link } from "@inertiajs/react";

/** Brand: inline SVG mark + wordmark, used on the app shell and auth pages. */
export default function Brand({
  href,
  className,
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 font-bold text-foreground tracking-tight hover:no-underline ${className ?? ""}`}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <svg
          viewBox="0 0 32 32"
          width="18"
          height="18"
          fill="none"
          aria-hidden="true"
        >
          <path d="M17.8 5.6 8.4 18h5.2l-1.2 8.4 9.2-12h-5.2z" fill="currentColor" />
        </svg>
      </span>
      {/* Hidden in the collapsed sidebar rail (group/sidebar ancestor);
          inert outside the app shell (auth pages, home). */}
      <span className="group-data-[state=collapsed]/sidebar:hidden">Dulak</span>
    </Link>
  );
}
