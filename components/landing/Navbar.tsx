"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#0F172A] border-slate-800"
          : "bg-transparent border-slate-800/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-7 h-7">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7">
              <polygon points="16,2 30,28 2,28" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
              <polygon points="16,10 24,24 8,24" fill="#7C3AED" opacity="0.4"/>
              <circle cx="16" cy="16" r="2.5" fill="#A78BFA"/>
            </svg>
          </div>
          <span className="text-base font-medium tracking-tight text-slate-50 group-hover:text-purple-400 transition-colors">
            Synthiq
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
            Pricing
          </Link>
          <Link href="/dashboard" className="text-sm text-slate-400 hover:text-slate-100 transition-colors">
            Dashboard
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">Sign in</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard">Start Free</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-slate-100 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#0F172A] border-b border-slate-800 px-6 pb-4"
        >
          <div className="flex flex-col gap-4 pt-2">
            <Link href="#features" className="text-sm text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(false)}>
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(false)}>
              Pricing
            </Link>
            <Link href="/dashboard" className="text-sm text-slate-400 hover:text-slate-100" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
            <Button size="sm" className="w-full" asChild>
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>Start Free</Link>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
