// SAMPLE DATA ONLY. These are invented jobs and companies for the prototype. Real data arrives in Phase 5.
export const CATEGORIES = [
  "Software Development", "Data & Analytics", "Design", "Marketing",
  "Sales & BD", "Customer Support", "Finance & Accounts", "HR & Operations",
] as const;
export type Category = (typeof CATEGORIES)[number];
export type JobMode = "Remote" | "Hybrid" | "Onsite";
export type JobType = "Full-time" | "Internship";
export type Bucket = "Student" | "0–1 yr" | "1–2 yrs";

export interface Job {
  id: string; title: string; company: string; loc: string; mode: JobMode; type: JobType;
  exp: string; bucket: Bucket; salary: string; sal: number; skills: string[];
  posted: string; ago: number; category: Category; color: string;
}

const COLORS = ["#4F46E5", "#6D5BD0", "#5B4BB5", "#3F3D9C", "#7C3AED", "#6B5B95"];

const raw: Omit<Job, "color">[] = [
  { id: "junior-data-analyst", title: "Junior Data Analyst", company: "Lumen Analytics (sample)", loc: "Bengaluru", mode: "Hybrid", type: "Full-time", exp: "0–1 yr", bucket: "0–1 yr", salary: "₹4–6 LPA", sal: 4, skills: ["SQL", "Excel", "Power BI"], posted: "2 hours ago", ago: 0, category: "Data & Analytics" },
  { id: "graduate-engineer-trainee", title: "Graduate Engineer Trainee", company: "Kaveri Systems (sample)", loc: "Chennai", mode: "Onsite", type: "Full-time", exp: "0 yr", bucket: "0–1 yr", salary: "₹3.5–4.5 LPA", sal: 3.5, skills: ["Java", "SQL", "Git"], posted: "5 hours ago", ago: 0, category: "Software Development" },
  { id: "frontend-developer-intern", title: "Frontend Developer Intern", company: "Northgrid Labs (sample)", loc: "Remote (India)", mode: "Remote", type: "Internship", exp: "Student", bucket: "Student", salary: "₹15,000/mo", sal: 1.8, skills: ["React", "TypeScript", "CSS"], posted: "Today", ago: 0, category: "Software Development" },
  { id: "content-marketing-intern", title: "Content Marketing Intern", company: "Paperboat Media (sample)", loc: "Mumbai", mode: "Hybrid", type: "Internship", exp: "Student", bucket: "Student", salary: "₹10,000/mo", sal: 1.2, skills: ["Writing", "SEO", "Canva"], posted: "Yesterday", ago: 1, category: "Marketing" },
  { id: "customer-support-associate", title: "Customer Support Associate", company: "Helpdesk Hub (sample)", loc: "Hyderabad", mode: "Onsite", type: "Full-time", exp: "0–1 yr", bucket: "0–1 yr", salary: "₹2.4–3.2 LPA", sal: 2.4, skills: ["Communication", "CRM", "English"], posted: "Yesterday", ago: 1, category: "Customer Support" },
  { id: "associate-backend-developer", title: "Associate Backend Developer", company: "Orchard Pay (sample)", loc: "Pune", mode: "Hybrid", type: "Full-time", exp: "1–2 yrs", bucket: "1–2 yrs", salary: "₹5–8 LPA", sal: 5, skills: ["Spring Boot", "PostgreSQL", "REST"], posted: "2 days ago", ago: 2, category: "Software Development" },
  { id: "ui-ux-design-intern", title: "UI/UX Design Intern", company: "Marigold Studio (sample)", loc: "Remote (India)", mode: "Remote", type: "Internship", exp: "Student", bucket: "Student", salary: "₹12,000/mo", sal: 1.4, skills: ["Figma", "Wireframing"], posted: "2 days ago", ago: 2, category: "Design" },
  { id: "business-development-trainee", title: "Business Development Trainee", company: "Sunrise Retail (sample)", loc: "Delhi NCR", mode: "Onsite", type: "Full-time", exp: "0–1 yr", bucket: "0–1 yr", salary: "₹3–4 LPA + incentives", sal: 3, skills: ["Sales", "Negotiation", "Excel"], posted: "3 days ago", ago: 3, category: "Sales & BD" },
  { id: "accounts-executive", title: "Accounts Executive", company: "Banyan Finance (sample)", loc: "Kolkata", mode: "Onsite", type: "Full-time", exp: "0–2 yrs", bucket: "0–1 yr", salary: "₹2.8–3.6 LPA", sal: 2.8, skills: ["Tally", "GST", "Excel"], posted: "3 days ago", ago: 3, category: "Finance & Accounts" },
  { id: "hr-operations-intern", title: "HR Operations Intern", company: "Peopleworks (sample)", loc: "Ahmedabad", mode: "Hybrid", type: "Internship", exp: "Student", bucket: "Student", salary: "₹8,000/mo", sal: 1, skills: ["Recruitment", "MS Office"], posted: "4 days ago", ago: 4, category: "HR & Operations" },
  { id: "qa-test-engineer", title: "QA Test Engineer", company: "Bluepeak Software (sample)", loc: "Remote (India)", mode: "Remote", type: "Full-time", exp: "0–2 yrs", bucket: "0–1 yr", salary: "₹4–5.5 LPA", sal: 4, skills: ["Selenium", "Manual testing", "Jira"], posted: "5 days ago", ago: 5, category: "Software Development" },
  { id: "data-science-intern", title: "Data Science Intern", company: "Lumen Analytics (sample)", loc: "Bengaluru", mode: "Hybrid", type: "Internship", exp: "Student", bucket: "Student", salary: "₹20,000/mo", sal: 2.4, skills: ["Python", "Pandas", "Statistics"], posted: "6 days ago", ago: 6, category: "Data & Analytics" },
  { id: "technical-support-engineer", title: "Technical Support Engineer", company: "Bluepeak Software (sample)", loc: "Pune", mode: "Onsite", type: "Full-time", exp: "1–2 yrs", bucket: "1–2 yrs", salary: "₹4.5–6 LPA", sal: 4.5, skills: ["SQL", "Linux", "Communication"], posted: "1 week ago", ago: 7, category: "Customer Support" },
  { id: "digital-marketing-executive", title: "Digital Marketing Executive", company: "Paperboat Media (sample)", loc: "Remote (India)", mode: "Remote", type: "Full-time", exp: "0–1 yr", bucket: "0–1 yr", salary: "₹3–4.2 LPA", sal: 3, skills: ["SEO", "Google Ads", "Excel"], posted: "1 week ago", ago: 7, category: "Marketing" },
];

export const JOBS: Job[] = raw.map((j, i) => ({ ...j, color: COLORS[i % COLORS.length] }));
export const findJob = (id: string) => JOBS.find((j) => j.id === id);
