import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-footer text-body2">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-12 gap-y-6 px-6 py-10">
        <div className="max-w-[420px]">
          <div className="font-heading text-[22px] font-bold text-ink">Kickoff</div>
          <p className="mt-2 text-sm">Entry-level jobs and internships for India. Prototype: no real listings, accounts or data are used.</p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm">
          <Link href="/jobs" className="text-ink">Jobs</Link>
          <Link href="/#categories" className="text-ink">Categories</Link>
          <Link href="/#features" className="text-ink">Why Kickoff</Link>
        </div>
        <p className="max-w-[360px] text-[13px]">
          Compatibility scores in the future resume tool are estimates by Kickoff, not scores from any employer or applicant tracking system.
        </p>
      </div>
    </footer>
  );
}
