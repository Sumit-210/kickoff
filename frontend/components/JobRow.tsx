"use client";
import { Bookmark } from "lucide-react";
import Link from "next/link";
import type { Job } from "@/lib/jobs";
import { useSavedJobs } from "@/lib/useSavedJobs";

export function Logo({ job, size = 52 }: { job: Job; size?: number }) {
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-2xl font-heading text-xl font-bold text-white"
      style={{ width: size, height: size, background: job.color }}>
      {job.company[0]}
    </div>
  );
}

export function SaveButton({ id, label = false }: { id: string; label?: boolean }) {
  const { isSaved, toggle } = useSavedJobs();
  const on = isSaved(id);
  return (
    <button onClick={() => toggle(id)} aria-pressed={on} aria-label={on ? "Remove saved job" : "Save job"}
      className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border2 bg-surface px-4 text-sm font-semibold text-ink transition hover:shadow-md">
      <Bookmark className="h-[18px] w-[18px]" fill={on ? "currentColor" : "none"} />
      {label || on ? (on ? "Saved" : "Save job") : "Save"}
    </button>
  );
}

export default function JobRow({ job }: { job: Job }) {
  return (
    <article className="flex flex-wrap items-center gap-x-5 gap-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:shadow-md">
      <Logo job={job} />
      <div className="min-w-0 flex-[2_1_280px]">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/jobs/${job.id}`} className="text-lg font-semibold text-ink hover:text-accentText">{job.title}</Link>
          <span className="rounded-full bg-accentSoft px-2.5 py-0.5 text-[11px] font-semibold text-ink">{job.type}</span>
        </div>
        <div className="mt-0.5 text-sm text-muted">{job.company} · {job.loc} · {job.mode} · {job.exp}</div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {job.skills.map((s) => (
            <span key={s} className="rounded-md bg-chip px-2 py-0.5 text-xs text-body2">{s}</span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-[1_1_130px]">
        <div className="font-heading text-lg font-bold text-ink">{job.salary}</div>
        <div className="text-[13px] text-muted">{job.posted} · sample listing</div>
      </div>
      <SaveButton id={job.id} />
    </article>
  );
}
