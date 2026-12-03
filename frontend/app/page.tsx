"use client";

import { MapPin, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import JobRow, { Logo } from "@/components/JobRow";
import { CATEGORIES, JOBS } from "@/lib/jobs";

const SUGGESTIONS = ["Data analyst", "Intern", "React", "SQL"];

function SampleBadge() {
  return <span className="rounded-full bg-band px-3 py-0.5 text-xs font-semibold text-ink">SAMPLE DATA</span>;
}

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (location.trim()) p.set("l", location.trim());
    router.push(`/jobs${p.toString() ? `?${p.toString()}` : ""}`);
  };

  const featured = JOBS.slice(0, 3);
  const latest = JOBS.slice(0, 6);

  return (
    <main>
      <section className="bg-gradient-to-b from-hero to-bg">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-10 px-6 py-12 md:py-[72px]">
          <div className="min-w-0 flex-[1_1_520px]">
            <span className="inline-block rounded-full bg-accentSoft px-3 py-1 text-[13px] font-semibold text-ink">
              Built for freshers · 0–2 years · internships · career gaps
            </span>
            <h1 className="mb-4 mt-5 font-heading text-[clamp(36px,9.5vw,56px)] font-extrabold leading-[1.08] tracking-tight">
              Your first job,<br />without the guesswork.
            </h1>
            <p className="mb-7 max-w-[560px] text-lg text-body2">
              Search entry-level roles and internships across India, check your resume against a job, and track every application in one place.
            </p>
            <form onSubmit={submit} role="search" className="flex flex-wrap gap-2 rounded-2xl border border-border2 bg-surface p-2 shadow-lg shadow-[#241B3D]/10">
              <label className="flex min-h-[52px] min-w-0 flex-[1_1_200px] items-center gap-2.5 px-3">
                <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Job title, skill or company"
                  aria-label="Job title, skill or company" className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
              </label>
              <label className="flex min-h-[52px] min-w-0 flex-[1_1_180px] items-center gap-2.5 border-t border-border px-3 sm:border-l sm:border-t-0">
                <MapPin className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder='City or "remote"'
                  aria-label="City or remote" className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
              </label>
              <button type="submit" className="min-h-[52px] w-full rounded-xl bg-btn px-7 font-semibold text-white transition hover:bg-btnHover sm:w-auto">
                Search jobs
              </button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span>Try:</span>
              {SUGGESTIONS.map((s) => (
                <Link key={s} href={`/jobs?q=${encodeURIComponent(s === "Intern" ? "intern" : s)}`}
                  className="flex min-h-[36px] items-center rounded-full border border-border2 bg-surface px-3.5 text-sm text-ink hover:shadow-md">
                  {s}
                </Link>
              ))}
            </div>
          </div>

          <div className="min-w-0 max-w-[440px] flex-[1_1_320px]">
            <div className="rounded-[20px] border border-border bg-surface p-[22px] shadow-xl shadow-[#241B3D]/10">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-heading text-lg font-bold">Application tracker</span>
                <span className="rounded-full bg-band px-2.5 py-0.5 text-[11px] font-semibold text-ink">SAMPLE PREVIEW</span>
              </div>
              <div className="flex flex-col gap-2.5">
                {[
                  ["Junior Data Analyst", "Lumen Analytics (sample)", "Interview", "bg-okBg text-okText"],
                  ["Graduate Engineer Trainee", "Kaveri Systems (sample)", "Applied", "bg-accentSoft text-ink"],
                  ["Content Intern", "Paperboat Media (sample)", "Saved", "bg-chip text-body2"],
                ].map(([t, c, s, cls]) => (
                  <div key={t} className="flex items-center justify-between gap-2 rounded-xl border border-border px-3.5 py-3">
                    <div><div className="text-[15px] font-semibold">{t}</div><div className="text-[13px] text-muted">{c}</div></div>
                    <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{s}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3.5 text-[13px] text-muted">Resume match preview: <strong className="text-ink">estimated, not an employer ATS score.</strong></p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-[1200px] px-6 pt-12">
        <h2 className="font-heading text-[clamp(26px,6.5vw,32px)] font-bold tracking-tight">Popular categories</h2>
        <p className="mb-5 mt-1 text-muted">Pick one to see matching sample jobs. Counts reflect the sample data only.</p>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/jobs?category=${encodeURIComponent(c)}`}
              className="flex min-h-[76px] min-w-0 flex-[1_1_240px] flex-col justify-center gap-0.5 rounded-2xl border border-border bg-surface px-[18px] py-3.5 text-ink transition hover:shadow-md">
              <span className="font-heading text-[17px] font-bold">{c}</span>
              <span className="text-[13px] text-muted">{JOBS.filter((j) => j.category === c).length} sample jobs</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-heading text-[clamp(26px,6.5vw,32px)] font-bold tracking-tight">Featured jobs</h2>
          <SampleBadge />
        </div>
        <div className="flex flex-wrap gap-4">
          {featured.map((j) => (
            <div key={j.id} className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-2xl border border-border border-t-4 border-t-deco bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Logo job={j} size={44} />
                <div className="min-w-0">
                  <Link href={`/jobs/${j.id}`} className="text-[17px] font-semibold leading-tight text-ink hover:text-accentText">{j.title}</Link>
                  <div className="text-sm text-muted">{j.company}</div>
                </div>
              </div>
              <div className="text-sm text-body2">{j.loc} · {j.mode} · {j.exp}</div>
              <div className="font-heading text-lg font-bold">{j.salary}</div>
              <div className="text-[13px] text-muted">{j.posted}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="jobs" className="mx-auto max-w-[1200px] px-6 pt-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-heading text-[clamp(26px,6.5vw,32px)] font-bold tracking-tight">Latest jobs</h2>
          <SampleBadge />
        </div>
        <div className="flex flex-col gap-3">
          {latest.map((j) => <JobRow key={j.id} job={j} />)}
        </div>
        <div className="mt-5">
          <Link href="/jobs" className="font-semibold text-accentText hover:underline">Open the full job search with filters →</Link>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-[1200px] px-6 pt-16">
        <h2 className="mb-1.5 font-heading text-[clamp(26px,6.5vw,32px)] font-bold tracking-tight">Made for the first rung of the ladder</h2>
        <p className="mb-6 text-muted">What the full product will do. Items marked with a phase are planned, not built yet.</p>
        <div className="flex flex-wrap gap-4">
          {[
            ["PHASES 4–5", "Fresher-first search", "Filter by 0–2 years, internships, remote, hybrid, salary and skills. Only roles that suit early careers and career-gap returners."],
            ["PHASE 7", "Honest resume check", "Upload a PDF, see missing skills and improvement tips. Scores are our own estimate and never presented as an employer ATS score."],
            ["PHASE 7", "Application tracker", "Saved, applied, shortlisted, interview, rejected, offered — every application in one board."],
          ].map(([tag, title, text]) => (
            <div key={title} className="min-w-0 flex-[1_1_300px] rounded-2xl border border-border bg-surface p-6">
              <div className="text-xs font-semibold text-muted">{tag}</div>
              <h3 className="mb-2 mt-1.5 font-heading text-xl font-bold">{title}</h3>
              <p className="text-[15px] text-body2">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-14">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] bg-band p-[clamp(24px,5vw,40px)]">
          <div className="min-w-0 flex-[1_1_360px]">
            <h2 className="mb-1.5 font-heading text-[30px] font-bold tracking-tight">Ready to find your first role?</h2>
            <p className="text-body2">Try the full search with sidebar filters.</p>
          </div>
          <Link href="/jobs" className="flex min-h-[52px] items-center rounded-xl bg-btn px-7 font-bold text-white transition hover:bg-btnHover">Open full job search</Link>
        </div>
      </section>
    </main>
  );
}
