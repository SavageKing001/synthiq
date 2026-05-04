"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock, Zap } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import { Badge } from "@/components/ui/badge";
import MarkdownContent from "@/components/ui/MarkdownContent";
import { MOCK_QUERY } from "@/lib/mock-data";
import type { AIModel } from "@/types";

const MODEL_CONFIG: Record<AIModel, { color: string; dot: string }> = {
  chatgpt: { color: "text-emerald-400", dot: "bg-emerald-500" },
  claude:  { color: "text-purple-400",  dot: "bg-purple-500"  },
  gemini:  { color: "text-blue-400",    dot: "bg-blue-500"    },
};

function ConfidenceRing({ score, model }: { score: number; model: AIModel }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const ringColor = model === "chatgpt" ? "#10B981" : model === "claude" ? "#8B5CF6" : "#3B82F6";

  return (
    <div className="relative w-14 h-14 flex items-center justify-center">
      <svg className="w-14 h-14 -rotate-90" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={radius} fill="none" stroke="#1E293B" strokeWidth="4" />
        <circle
          cx="36" cy="36" r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-xs text-slate-300">{score}%</span>
    </div>
  );
}

export default function QueryDetailPage() {
  const query = MOCK_QUERY;

  return (
    <div className="flex h-screen bg-[#0F172A] overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-slate-800 bg-[#0F172A] px-6 py-4 flex items-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft size={15} />
            Back
          </Link>
          <div className="w-px h-4 bg-slate-800" />
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-medium text-slate-200 truncate">{query.prompt}</h1>
            <p className="text-xs text-slate-500 mt-0.5">{new Date(query.createdAt).toLocaleString()}</p>
          </div>
          <Badge variant="default" className="shrink-0">
            <Zap size={10} className="mr-1" />
            {query.synthesis.overallConfidence}% confidence
          </Badge>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8 space-y-7">
          {/* Summary row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-3 gap-4"
          >
            {query.responses.map((r) => {
              const config = MODEL_CONFIG[r.model];
              return (
                <div key={r.model} className="rounded-lg border border-slate-800 p-4 flex items-center gap-3">
                  <ConfidenceRing score={r.confidence} model={r.model} />
                  <div>
                    <p className={`text-sm font-medium ${config.color}`}>{r.modelLabel}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock size={10} /> {r.processingTime}s
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Synthesis */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="rounded-lg border border-slate-800 border-l-2 border-l-purple-700/60 p-7 space-y-4"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-purple-400" />
              <h2 className="text-sm font-medium text-slate-100">Synthesized Answer</h2>
            </div>
            <MarkdownContent content={query.synthesis.answer} />
            <div className="pt-2 border-t border-slate-800/50">
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="font-medium text-slate-400">Synthesis reasoning: </span>
                {query.synthesis.reasoning}
              </p>
            </div>
          </motion.section>

          {/* Raw responses */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="space-y-4"
          >
            <h2 className="text-sm font-medium text-slate-200">Raw Model Responses</h2>
            <div className="space-y-3">
              {query.responses.map((r) => {
                const config = MODEL_CONFIG[r.model];
                return (
                  <div
                    key={r.model}
                    className="rounded-lg border border-slate-800 p-6 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
                      <span className={`text-sm font-medium ${config.color}`}>{r.modelLabel}</span>
                      <span className="ml-auto text-xs text-slate-500">{r.confidence}% confidence · {r.processingTime}s</span>
                    </div>
                    <MarkdownContent content={r.response} />
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* Divergence analysis */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle size={15} className="text-amber-400" />
              <h2 className="text-sm font-medium text-slate-200">Divergence Points</h2>
              <Badge variant="warning" className="ml-1">{query.divergencePoints.length} found</Badge>
            </div>
            <div className="space-y-3">
              {query.divergencePoints.map((point, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-800 border-l-2 border-l-amber-700/50 p-6 space-y-4"
                >
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-xs text-amber-400 shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <h3 className="text-sm font-medium text-slate-200">{point.topic}</h3>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3 pl-7">
                    {[
                      { model: "chatgpt" as AIModel, label: "ChatGPT", stance: point.chatgptStance },
                      { model: "claude" as AIModel, label: "Claude", stance: point.claudeStance },
                      { model: "gemini" as AIModel, label: "Gemini", stance: point.geminiStance },
                    ].map((item) => {
                      const c = MODEL_CONFIG[item.model];
                      return (
                        <div key={item.model} className="rounded-lg border border-slate-800 p-3 space-y-1.5">
                          <p className={`text-xs font-medium ${c.color}`}>{item.label}</p>
                          <p className="text-xs text-slate-400 leading-snug">{item.stance}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pl-7">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/30 p-3">
                      <p className="text-xs font-medium text-slate-400 mb-1">Resolution</p>
                      <p className="text-xs text-slate-300 leading-snug">{point.resolution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
