import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Pricing from "@/components/landing/Pricing";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />

        {/* Footer CTA */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center rounded-lg border border-slate-800 p-14">
            <h2 className="text-2xl md:text-3xl font-medium text-slate-50 mb-3">
              Stop guessing. Start knowing.
            </h2>
            <p className="text-slate-400 mb-8 text-base">
              Join 2,400+ professionals who use Synthiq to get higher-confidence answers faster.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium px-7 py-3 rounded-lg transition-colors text-sm"
            >
              Start for free
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
              <polygon points="16,2 30,28 2,28" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
              <polygon points="16,10 24,24 8,24" fill="#7C3AED" opacity="0.4"/>
              <circle cx="16" cy="16" r="2.5" fill="#A78BFA"/>
            </svg>
            <span className="text-sm font-medium text-slate-400">Synthiq</span>
          </div>
          <p className="text-xs text-slate-600">
            © 2024 Synthiq Inc. · Three AI minds. One verified answer.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Docs"].map((link) => (
              <Link key={link} href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
