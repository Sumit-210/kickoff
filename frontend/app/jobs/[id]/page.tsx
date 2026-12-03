import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo, SaveButton } from "@/components/JobRow";
import { findJob, JOBS } from "@/lib/jobs";

export function generateStaticParams() {
  return JOBS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = findJob(id);
  return { title: job ? `${job.title} - Kickoff (sample)` : "Job not found - Kickoff" };
}

export default async function JobDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = findJob(id);
  if (!job) notFound();
  const similar = JOBS.filter((j) => j.id !== job.id && j.category === job.category).slice(0, 2);
  const card = "rounded-2xl border border-border bg-surface p-6";

  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/jobs" className="text-accentText">All jobs</Link> / {job.category} / {job.title}
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-5 rounded-[20px] border border-border bg-surface p-7">
        <Logo job={job} size={72} />
        <div className="min-w-0 flex-[1_1_320px]">
          <h1 className="font-heading text-[clamp(26px,7vw,34px)] font-extrabold leading-tight tracking-tight">{job.title}</h1>
          <div className="mt-1 text-muted">{job.company} · {job.loc} · {job.mode} · Posted {job.posted}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-accentSoft px-3 py-0.5 text-[13px] font-semibold text-ink">{job.type}</span>
            <span className="rounded-full bg-chip px-3 py-0.5 text-[13px] font-semibold text-body2">{job.exp} experience</span>
            <span className="rounded-full bg-chip px-3 py-0.5 text-[13px] font-semibold text-body2">{job.salary}</span>
            <span className="rounded-full bg-band px-3 py-0.5 text-[13px] font-semibold text-ink">SAMPLE DATA</span>
          </div>
        </div>
        <div className="flex min-w-[200px] flex-[0_1_240px] flex-col gap-2.5">
          <button disabled title="Real apply links arrive with job data in Phase 5"
            className="min-h-[52px] cursor-not-allowed rounded-xl bg-btn font-semibold text-white opacity-60">Apply on source site</button>
          <SaveButton id={job.id} label />
          <div className="text-xs text-muted">Real listings will link to the original posting and credit the source.</div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
          <section className={card}>
            <h2 className="mb-2 font-heading text-[22px] font-bold">About the role</h2>
            <p className="text-body2">Sample text: this invented role at {job.company} is used to preview the page. Training is provided for fresh graduates, and real descriptions will appear here once job data is connected.</p>
          </section>
          <section className={card}>
            <h2 className="mb-2 font-heading text-[22px] font-bold">Responsibilities</h2>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-body2">
              <li>Support the team day to day and learn on the job</li>
              <li>Use {job.skills.join(", ")} in real tasks</li>
              <li>Share progress in short weekly updates</li>
            </ul>
          </section>
          <section className={card}>
            <h2 className="mb-3 font-heading text-[22px] font-bold">Skills required</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((s) => <span key={s} className="rounded-lg bg-chip px-3 py-1 text-sm text-body2">{s}</span>)}
            </div>
            <p className="mt-4 border-t border-border pt-3.5 text-sm text-muted">
              Coming in Phase 7: upload your resume to see an estimated match and missing skills for this job. It is our own estimate, not an employer ATS score.
            </p>
          </section>
        </div>

        <aside className="flex min-w-0 flex-[1_1_280px] flex-col gap-5">
          <section className={card}>
            <h2 className="mb-2.5 font-heading text-xl font-bold">Job overview</h2>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[15px]">
              <dt className="text-muted">Location</dt><dd>{job.loc} ({job.mode.toLowerCase()})</dd>
              <dt className="text-muted">Salary</dt><dd>{job.salary}</dd>
              <dt className="text-muted">Experience</dt><dd>{job.exp}</dd>
              <dt className="text-muted">Category</dt><dd>{job.category}</dd>
              <dt className="text-muted">Source</dt><dd>Sample data</dd>
            </dl>
          </section>
          <section className={card}>
            <h2 className="mb-2.5 font-heading text-xl font-bold">About the company</h2>
            <p className="text-[15px] text-body2">{job.company} is an invented company used for this prototype. Real company details will appear here when job data is connected.</p>
          </section>
          {similar.length > 0 && (
            <section className={card}>
              <h2 className="mb-2.5 font-heading text-xl font-bold">Similar jobs</h2>
              <div className="flex flex-col gap-2.5 text-[15px]">
                {similar.map((s) => (
                  <Link key={s.id} href={`/jobs/${s.id}`} className="font-semibold text-ink hover:text-accentText">
                    {s.title}
                    <span className="block text-[13px] font-normal text-muted">{s.company} · {s.loc}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
          <button disabled className="min-h-[44px] cursor-not-allowed rounded-xl border border-border2 text-muted">Report this job (coming in Phase 8)</button>
        </aside>
      </div>
    </main>
  );
}
