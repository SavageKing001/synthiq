"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/dashboard/Sidebar";
import PromptInput from "@/components/dashboard/PromptInput";
import AIResponseCard from "@/components/dashboard/AIResponseCard";
import SynthesisPanel from "@/components/dashboard/SynthesisPanel";
import { MOCK_QUERY } from "@/lib/mock-data";

type ViewState = "empty" | "loading" | "results";

export default function DashboardPage() {
  const [viewState, setViewState] = useState<ViewState>("results");
  const [currentQuery, setCurrentQuery] = useState(MOCK_QUERY);

  const handleSubmit = (prompt: string) => {
    setViewState("loading");
    setTimeout(() => {
      setCurrentQuery({ ...MOCK_QUERY, prompt });
      setViewState("results");
    }, 2800);
  };

  return (
    <div className="flex h-screen bg-[#0F172A] overflow-hidden">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="h-14 border-b border-slate-800 flex items-center px-6 gap-3 shrink-0">
          <h1 className="text-sm text-slate-400 truncate">
            {viewState === "results" && currentQuery
              ? currentQuery.prompt.length > 60
                ? currentQuery.prompt.slice(0, 60) + "…"
                : currentQuery.prompt
              : "New Query"}
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
            {/* Prompt input */}
            <PromptInput
              onSubmit={handleSubmit}
              isLoading={viewState === "loading"}
            />

            {/* Empty state */}
            {viewState === "empty" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-12 h-12 rounded-lg border border-slate-800 flex items-center justify-center mb-4">
                  <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                    <polygon points="16,2 30,28 2,28" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinejoin="round"/>
                    <circle cx="16" cy="16" r="2.5" fill="#A78BFA"/>
                  </svg>
                </div>
                <h2 className="text-base font-medium text-slate-300 mb-2">Ready to synthesize</h2>
                <p className="text-sm text-slate-500 max-w-sm">
                  Ask any question above. Synthiq will query ChatGPT, Claude, and Gemini in parallel and return a verified answer.
                </p>
              </motion.div>
            )}

            {/* AI response cards */}
            {(viewState === "loading" || viewState === "results") && (
              <>
                <div className="grid md:grid-cols-3 gap-4">
                  {currentQuery.responses.map((response, i) => (
                    <AIResponseCard
                      key={response.model}
                      response={response}
                      isLoading={viewState === "loading"}
                      index={i}
                    />
                  ))}
                </div>

                {/* Synthesis panel */}
                <SynthesisPanel
                  synthesis={currentQuery.synthesis}
                  queryId={currentQuery.id}
                  isLoading={viewState === "loading"}
                />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
