const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export type Health = { status: string; service: string; database: string; time: string };

export async function getHealth(): Promise<Health> {
  const res = await fetch(`${API_URL}/api/health`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Backend responded ${res.status}`);
  return res.json();
}
