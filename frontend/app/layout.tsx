import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const heading = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Kickoff - Jobs and internships for freshers in India",
  description: "Entry-level jobs and internships for Indian freshers.",
};

const themeScript = `try{if(localStorage.getItem('kickoff-dark')==='1')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${heading.variable} ${body.variable} font-body text-base leading-relaxed`}>
        <div className="bg-band px-6 py-2 text-center text-[13px] text-ink">
          PROTOTYPE · All jobs, companies and numbers are SAMPLE DATA. No real listings yet.
        </div>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
