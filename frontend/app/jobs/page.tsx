import { Suspense } from "react";
import JobsClient from "@/components/JobsClient";

export const metadata = { title: "Job search - Kickoff" };

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1200px] px-6 py-16 text-muted">Loading jobs…</div>}>
      <JobsClient />
    </Suspense>
  );
}
