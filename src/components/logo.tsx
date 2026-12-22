import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="InvoicePilot home"
      className="group inline-flex items-center gap-2.5"
    >
      <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-accent text-white shadow-sm transition group-hover:bg-accent-dark">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 2.5h8.5L19 7v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V4a1.5 1.5 0 0 1 1.5-1.5Z" />
          <path d="M14 2.5V7h4.5" />
          <path d="m9 15 2 2 4-4.5" />
        </svg>
      </span>
      <span
        className={`text-[17px] font-semibold tracking-tight ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        Invoice
        <span className={light ? "text-[#86d5bd]" : "text-accent"}>Pilot</span>
      </span>
    </Link>
  );
}
