"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Clock, ChevronRight, Plus, LayoutDashboard, Settings } from "lucide-react";
import { MOCK_QUERY_HISTORY } from "@/lib/mock-data";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 h-screen sticky top-0 border-r border-slate-800 bg-slate-900/30">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
            <polygon points="16,2 30,28 2,28" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round"/>
            <polygon points="16,10 24,24 8,24" fill="#7C3AED" opacity="0.4"/>
            <circle cx="16" cy="16" r="2.5" fill="#A78BFA"/>
          </svg>
          <span className="text-sm font-medium text-slate-50 group-hover:text-purple-400 transition-colors">
            Synthiq
          </span>
        </Link>
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto p-3 gap-0.5">
        {/* Nav links */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
            pathname === "/dashboard"
              ? "bg-slate-800 text-slate-100"
              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
          }`}
        >
          <LayoutDashboard size={15} />
          Dashboard
        </Link>

        {/* New query button */}
        <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-colors">
          <Plus size={15} />
          New Query
        </button>

        {/* History section */}
        <div className="mt-5 mb-1">
          <div className="flex items-center gap-2 px-3 mb-2">
            <Clock size={11} className="text-slate-600" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">
              Recent Queries
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            {MOCK_QUERY_HISTORY.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  href={`/dashboard/query/${item.id}`}
                  className={`flex items-start gap-2 px-3 py-2 rounded-lg text-sm transition-colors group ${
                    pathname === `/dashboard/query/${item.id}`
                      ? "bg-slate-800 text-slate-100"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-xs leading-tight">{item.prompt}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.date}</p>
                  </div>
                  <ChevronRight size={11} className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-40 transition-opacity" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800">
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-colors"
        >
          <Settings size={15} />
          Settings
        </Link>
        <div className="mt-1 px-3 py-2">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-medium text-white">
              V
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-300 truncate">vaibhavreddy0009</p>
              <p className="text-xs text-slate-600">Free plan</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
