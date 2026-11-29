"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { getHealth, type Health } from "@/lib/api";

export default function Home() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getHealth().then(setHealth).catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main className="min-h-screen bg-hero px-6 py-20">
      <div className="mx-auto max-w-xl">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight">Kickoff</h1>
        <p className="mt-2 text-muted">Project foundation (Phase 3). The real homepage is ported in the next module.</p>
        <section className="mt-8 rounded-card border border-border bg-surface p-6 shadow-sm" aria-live="polite">
          <h2 className="font-heading text-lg font-bold">Backend connection</h2>
          {!health && !error && (
            <p className="mt-3 flex items-center gap-2 text-muted"><Loader2 className="h-5 w-5 animate-spin" /> Checking...</p>
          )}
          {error && (
            <p className="mt-3 flex items-center gap-2"><XCircle className="h-5 w-5 text-red-600" /> Cannot reach backend: {error}</p>
          )}
          {health && (
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-ok" /> API: {health.status}</li>
              <li className="flex items-center gap-2">
                {health.database === "UP" ? <CheckCircle2 className="h-5 w-5 text-ok" /> : <XCircle className="h-5 w-5 text-red-600" />}
                Database: {health.database}
              </li>
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
