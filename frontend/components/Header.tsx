import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="border-b border-border bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3.5">
        <Link href="/" aria-label="Kickoff home" className="flex items-center gap-2.5 text-ink no-underline">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#4F46E5" />
            <path d="M8 22h6v-5h5v-5h5" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-heading text-[22px] font-bold tracking-tight">Kickoff</span>
        </Link>
        <nav aria-label="Main" className="flex flex-1 flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium">
          <Link href="/jobs" className="text-ink hover:text-accentText">Jobs</Link>
          <Link href="/#categories" className="text-ink hover:text-accentText">Categories</Link>
          <Link href="/#features" className="text-ink hover:text-accentText">Why Kickoff</Link>
        </nav>
        <div className="flex gap-2.5">
          <ThemeToggle />
          <button disabled title="Login arrives in Phase 6"
            className="min-h-[44px] cursor-not-allowed rounded-xl border border-border2 bg-surface px-4 text-sm font-semibold text-muted">
            Sign in
          </button>
        </div>
      </div>
    </header>
  );
}
