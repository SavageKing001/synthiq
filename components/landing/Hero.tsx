"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

function ConvergenceViz() {
  return (
    <div className="relative w-full max-w-lg mx-auto h-52 select-none" aria-hidden>
      <svg
        viewBox="0 0 400 220"
        className="absolute inset-0 w-full h-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Track lines */}
        <line x1="72"  y1="64"  x2="200" y2="148" stroke="#10B981" strokeWidth="1" opacity="0.1" />
        <line x1="200" y1="40"  x2="200" y2="148" stroke="#8B5CF6" strokeWidth="1" opacity="0.1" />
        <line x1="328" y1="64"  x2="200" y2="148" stroke="#3B82F6" strokeWidth="1" opacity="0.1" />

        {/* Animated flow lines */}
        <line x1="72"  y1="64"  x2="200" y2="148" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 11" opacity="0.55" className="flow-line" />
        <line x1="200" y1="40"  x2="200" y2="148" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="5 11" opacity="0.55" className="flow-line flow-delay-1" />
        <line x1="328" y1="64"  x2="200" y2="148" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="5 11" opacity="0.55" className="flow-line flow-delay-2" />

        {/* ChatGPT node */}
        <circle cx="72" cy="64" r="5" fill="#10B981" opacity="0.85" />
        <text x="72" y="83" textAnchor="middle" fill="#64748B" fontSize="10">ChatGPT</text>

        {/* Claude node */}
        <circle cx="200" cy="40" r="5" fill="#8B5CF6" opacity="0.85" />
        <text x="200" y="24" textAnchor="middle" fill="#64748B" fontSize="10">Claude</text>

        {/* Gemini node */}
        <circle cx="328" cy="64" r="5" fill="#3B82F6" opacity="0.85" />
        <text x="328" y="83" textAnchor="middle" fill="#64748B" fontSize="10">Gemini</text>

        {/* Synthiq center — subtle pulse rings */}
        <circle cx="200" cy="148" r="22" fill="none" stroke="#7C3AED" strokeWidth="1" opacity="0" className="synthiq-ring" />
        <circle cx="200" cy="148" r="22" fill="none" stroke="#7C3AED" strokeWidth="1" opacity="0" className="synthiq-ring synthiq-ring-2" />

        {/* Main circle */}
        <circle cx="200" cy="148" r="18" fill="#7C3AED" />
        <polygon points="200,141 207,153 193,153" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="200" cy="147" r="1.8" fill="white" opacity="0.9" />
        <text x="200" y="183" textAnchor="middle" fill="#8B5CF6" fontSize="10">Synthiq</text>

        {/* Output bar */}
        <defs>
          <linearGradient id="outputGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#10B981" stopOpacity="0.6" />
            <stop offset="50%"  stopColor="#7C3AED" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <rect x="150" y="204" width="100" height="2" rx="1" fill="url(#outputGrad)" opacity="0.6" />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6 overflow-hidden">
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-800/40 bg-purple-900/10 text-purple-400 text-xs font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          Multi-AI Ensemble Intelligence
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-medium tracking-tight text-slate-50 leading-[1.1] mb-6"
        >
          Three AI minds.
          <br />
          <span className="text-purple-300">One verified answer.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Synthiq routes every query through ChatGPT, Claude, and Gemini simultaneously — then synthesizes their responses into a single high-confidence answer with full attribution.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14"
        >
          <Button size="lg" className="gap-2 text-sm px-7" asChild>
            <Link href="/dashboard">
              Start Free
              <ArrowRight size={16} />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="gap-2 text-sm px-7" asChild>
            <Link href="/dashboard">
              <Play size={14} />
              See it in action
            </Link>
          </Button>
        </motion.div>

        {/* Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative max-w-md mx-auto rounded-lg border border-slate-800 bg-slate-900/40 p-8"
        >
          <ConvergenceViz />
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-7 text-sm text-slate-500"
        >
          Trusted by 2,400+ professionals at companies like{" "}
          <span className="text-slate-400">Stripe</span>,{" "}
          <span className="text-slate-400">Linear</span>, and{" "}
          <span className="text-slate-400">Vercel</span>
        </motion.p>
      </div>
    </section>
  );
}
