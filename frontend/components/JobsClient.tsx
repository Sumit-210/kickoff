"use client";

import { MapPin, Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import JobRow from "@/components/JobRow";
import { JOBS, type Job } from "@/lib/jobs";

const PAGE_SIZE = 5;
const SKILLS = ["SQL", "Excel", "React", "Java", "Python", "SEO"];
const toggleIn = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

type GroupKey = "types" | "modes" | "buckets" | "skills";

export default function JobsClient() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [location, setLocation] = useState(params.get("l") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [sel, setSel] = useState<Record<GroupKey, string[]>>({ types: [], modes: [], buckets: [], skills: [] });
  const [minSal, setMinSal] = useState(0);
  const [sort, setSort] = useState<"latest" | "salary">("latest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const l = location.trim().toLowerCase();
    const list = JOBS.filter((j: Job) => {
      const hay = `${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase();
      return (
        (!q || hay.includes(q)) &&
        (!l || `${j.loc} ${j.mode}`.toLowerCase().includes(l)) &&
        (!category || j.category === category) &&
        (!sel.types.length || sel.types.includes(j.type)) &&
        (!sel.modes.length || sel.modes.includes(j.mode)) &&
        (!sel.buckets.length || sel.buckets.includes(j.bucket)) &&
        (!sel.skills.length || sel.skills.some((s) => j.skills.includes(s))) &&
        j.sal >= minSal
      );
    });
    return list.sort((a, b) => (sort === "salary" ? b.sal - a.sal : a.ago - b.ago));
  }, [query, location, category, sel, minSal, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const flip = (key: GroupKey, v: string) => {
    setSel((s) => ({ ...s, [key]: toggleIn(s[key], v) }));
    setPage(1);
  };
  const clearAll = () => {
    setQuery(""); setLocation(""); setCategory(""); setMinSal(0); setPage(1);
    setSel({ types: [], modes: [], buckets: [], skills: [] });
  };
  const count = (key: GroupKey, v: string) =>
    JOBS.filter((j) => (key === "types" ? j.type === v : key === "modes" ? j.mode === v : key === "buckets" ? j.bucket === v : j.skills.includes(v))).length;

  const groups: { title: string; key: GroupKey; values: string[] }[] = [
    { title: "Job type", key: "types", values: ["Full-time", "Internship"] },
    { title: "Work mode", key: "modes", values: ["Remote", "Hybrid", "Onsite"] },
    { title: "Experience", key: "buckets", values: ["Student", "0–1 yr", "1–2 yrs"] },
    { title: "Skills", key: "skills", values: SKILLS },
  ];

  const pageBtn = (active: boolean, disabled = false) =>
    `min-h-[44px] min-w-[44px] rounded-xl border px-3.5 text-sm font-semibold transition ${
      active ? "border-btn bg-btn text-white" : "border-border2 bg-surface text-ink hover:shadow-md"
    } ${disabled ? "cursor-default opacity-45" : ""}`;

  return (
    <main>
      <section className="bg-gradient-to-b from-hero to-bg">
        <div className="mx-auto max-w-[1200px] px-6 pb-8 pt-10">
          <h1 className="mb-4 font-heading text-[clamp(28px,7vw,36px)] font-extrabold tracking-tight">Find your first role</h1>
          <div role="search" className="flex flex-wrap gap-2 rounded-2xl border border-border2 bg-surface p-2">
            <label className="flex min-h-[52px] min-w-0 flex-[1_1_200px] items-center gap-2.5 px-3">
              <Search className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Job title, skill or company"
                aria-label="Job title, skill or company" className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
            </label>
            <label className="flex min-h-[52px] min-w-0 flex-[1_1_180px] items-center gap-2.5 border-t border-border px-3 sm:border-l sm:border-t-0">
              <MapPin className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <input value={location} onChange={(e) => { setLocation(e.target.value); setPage(1); }} placeholder='City or "remote"'
                aria-label="City or remote" className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
            </label>
          </div>
          {category && (
            <button onClick={() => { setCategory(""); setPage(1); }}
              className="mt-3 min-h-[36px] rounded-full border border-border2 bg-surface px-3.5 text-sm font-semibold text-ink">
              Category: {category} ✕
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pt-6 lg:flex-row lg:items-start">
        <button onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border2 bg-surface font-semibold text-ink lg:hidden">
          <SlidersHorizontal className="h-5 w-5" aria-hidden="true" /> {showFilters ? "Hide filters" : "Show filters"}
        </button>

        <aside aria-label="Filters" className={`${showFilters ? "block" : "hidden"} min-w-0 rounded-2xl border border-border bg-surface p-5 lg:block lg:w-[280px] lg:shrink-0`}>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-heading text-lg font-bold">Filters</span>
            <button onClick={clearAll} className="min-h-[44px] px-2 font-semibold text-accentText">Clear all</button>
          </div>
          {groups.map((g) => (
            <fieldset key={g.key} className="min-w-0 border-t border-border pb-1.5 pt-3.5">
              <legend className="float-left w-full pb-1.5 text-sm font-semibold">{g.title}</legend>
              <div className="clear-both flex flex-col">
                {g.values.map((v) => (
                  <label key={v} className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-[15px]">
                    <input type="checkbox" checked={sel[g.key].includes(v)} onChange={() => flip(g.key, v)} className="h-[18px] w-[18px] accent-[#4F46E5]" />
                    <span className="flex-1">{v}</span>
                    <span className="text-[13px] text-muted">{count(g.key, v)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="border-t border-border pt-3.5">
            <label htmlFor="sal" className="mb-1.5 block text-sm font-semibold">Minimum salary: {minSal === 0 ? "any" : `₹${minSal} LPA+`}</label>
            <input id="sal" type="range" min={0} max={8} step={0.5} value={minSal}
              onChange={(e) => { setMinSal(Number(e.target.value)); setPage(1); }} className="w-full accent-[#4F46E5]" />
            <div className="text-xs text-muted">Internship stipends are shown as yearly equivalent.</div>
          </div>
        </aside>

        <section aria-label="Results" className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div aria-live="polite" className="text-muted">{filtered.length} of {JOBS.length} sample jobs · page {current} of {totalPages}</div>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-muted">Sort by</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as "latest" | "salary")}
                className="min-h-[44px] rounded-xl border border-border2 bg-surface px-3 text-sm text-ink">
                <option value="latest">Most recent</option>
                <option value="salary">Highest salary</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col gap-3" aria-busy="true">
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="flex animate-pulse items-center gap-4 rounded-2xl border border-border bg-surface p-5">
                  <div className="h-[52px] w-[52px] rounded-2xl bg-chip" />
                  <div className="flex flex-1 flex-col gap-2.5">
                    <div className="h-4 w-[55%] rounded-md bg-chip" /><div className="h-3 w-3/4 rounded-md bg-chip" /><div className="h-3 w-[35%] rounded-md bg-chip" />
                  </div>
                </div>
              ))}
            </div>
          ) : rows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border2 bg-surface px-6 py-12 text-center">
              <div className="font-heading text-[22px] font-bold">No sample jobs match these filters</div>
              <p className="mb-5 mt-2 text-muted">Loosen the salary slider or clear a few filters.</p>
              <button onClick={clearAll} className="min-h-[44px] rounded-xl bg-btn px-6 font-semibold text-white hover:bg-btnHover">Clear all filters</button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3">{rows.map((j) => <JobRow key={j.id} job={j} />)}</div>
              <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center gap-2">
                <button onClick={() => setPage(Math.max(1, current - 1))} disabled={current === 1} className={pageBtn(false, current === 1)}>Previous</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button key={n} onClick={() => setPage(n)} aria-current={n === current ? "page" : undefined} className={pageBtn(n === current)}>{n}</button>
                ))}
                <button onClick={() => setPage(Math.min(totalPages, current + 1))} disabled={current === totalPages} className={pageBtn(false, current === totalPages)}>Next</button>
              </nav>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
