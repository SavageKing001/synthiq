"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  "What are the best practices for API rate limiting?",
  "How do I improve my team's code review process?",
  "What's the best database for a high-read SaaS app?",
];

const MODEL_PILLS = [
  { label: "GPT-4o",      dot: "bg-emerald-500" },
  { label: "Claude 3.5",  dot: "bg-purple-500"  },
  { label: "Gemini 1.5",  dot: "bg-blue-500"    },
];

export default function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !isLoading) {
      onSubmit(value.trim());
    }
  };

  return (
    <div className="space-y-2.5">
      <form onSubmit={handleSubmit}>
        <div className="relative rounded-lg border border-slate-700 bg-slate-900 prompt-focus transition-colors duration-150">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Ask anything — Synthiq will consult all 3 AIs..."
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                handleSubmit(e as unknown as React.FormEvent);
              }
            }}
            className="
              w-full resize-none bg-transparent
              px-5 pt-4 pb-3
              text-sm text-slate-200 placeholder:text-slate-600
              focus:outline-none
              disabled:opacity-50 disabled:cursor-not-allowed
              min-h-[80px]
            "
            rows={3}
          />

          <div className="flex items-center justify-between px-4 pb-3 pt-1 border-t border-slate-800/50">
            <span className="flex items-center gap-1 text-xs text-slate-600 select-none">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-[10px] font-mono">
                ⌘
              </kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-slate-700 bg-slate-800/60 text-[10px] font-mono">
                ↵
              </kbd>
              <span className="ml-0.5 text-slate-600">to send</span>
            </span>

            <Button
              type="submit"
              size="sm"
              disabled={!value.trim() || isLoading}
              className="gap-1.5 h-8 px-4"
            >
              {isLoading ? (
                <motion.div
                  className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                <Send size={12} />
              )}
              {isLoading ? "Synthesizing…" : "Synthesize"}
            </Button>
          </div>
        </div>
      </form>

      {/* Model pills */}
      <div className="flex items-center gap-3 px-1">
        <span className="text-xs text-slate-600">Querying:</span>
        {MODEL_PILLS.map((pill) => (
          <span
            key={pill.label}
            className="inline-flex items-center gap-1.5 text-xs text-slate-600"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${pill.dot}`} />
            {pill.label}
          </span>
        ))}
      </div>

      {/* Example prompts */}
      {!isLoading && (
        <div className="flex flex-wrap gap-2 items-center px-1 pt-0.5">
          <span className="text-xs text-slate-600 flex items-center gap-1">
            <Sparkles size={10} className="text-purple-600" />
            Try:
          </span>
          {EXAMPLE_PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setValue(p)}
              className="text-xs text-slate-500 hover:text-slate-300 border border-slate-800 hover:border-slate-700 rounded-full px-3 py-1 transition-colors"
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
