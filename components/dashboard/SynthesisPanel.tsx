"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ExternalLink, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MarkdownContent from "@/components/ui/MarkdownContent";
import type { SynthesisResult } from "@/types";

const MODEL_COLORS: Record<string, string> = {
  chatgpt: "text-emerald-400",
  claude: "text-purple-400",
  gemini: "text-blue-400",
};

const MODEL_DOTS: Record<string, string> = {
  chatgpt: "bg-emerald-500",
  claude: "bg-purple-500",
  gemini: "bg-blue-500",
};

interface SynthesisPanelProps {
  synthesis: SynthesisResult;
  queryId: string;
  isLoading?: boolean;
}

export default function SynthesisPanel({ synthesis, queryId, isLoading }: SynthesisPanelProps) {
  const confidenceColor =
    synthesis.overallConfidence >= 90
      ? "text-emerald-400"
      : synthesis.overallConfidence >= 80
      ? "text-amber-400"
      : "text-red-400";

  if (isLoading) {
    return (
      <div className="rounded-lg border border-slate-800 border-l-2 border-l-purple-700/50 p-7 space-y-4">
        <div className="h-4 bg-slate-800 rounded w-28" />
        <div className="space-y-2">
          <div className="h-3 bg-slate-800 rounded w-full animate-pulse" />
          <div className="h-3 bg-slate-800 rounded w-5/6 animate-pulse" />
          <div className="h-3 bg-slate-800 rounded w-4/5 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-lg border border-slate-800 border-l-2 border-l-purple-700/60 p-7 flex flex-col gap-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles size={16} className="text-purple-400 shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-slate-100">Synthesis</h3>
            <p className="text-xs text-slate-500">Verified answer from 3 AI models</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="default" className="gap-1.5">
            <span className={`text-sm font-medium ${confidenceColor}`}>
              {synthesis.overallConfidence}%
            </span>
            <span className="text-slate-400">confidence</span>
          </Badge>
        </div>
      </div>

      {/* Synthesized answer */}
      <div className="rounded-lg border border-slate-800/60 bg-slate-900/40 p-5">
        <MarkdownContent content={synthesis.answer} />
      </div>

      {/* Sources */}
      <div className="space-y-2">
        <p className="text-xs text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Info size={11} />
          Source Attribution
        </p>
        <div className="grid sm:grid-cols-3 gap-2">
          {synthesis.sources.map((source) => (
            <div
              key={source.model}
              className="rounded-lg border border-slate-800 p-3 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${MODEL_DOTS[source.model]}`} />
                <span className={`text-xs font-medium ${MODEL_COLORS[source.model]}`}>
                  {source.modelLabel}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-snug">{source.contribution}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-800/40">
        <p className="text-xs text-slate-500">
          Synthesis consensus reached across all 3 models
        </p>
        <Button size="sm" variant="ghost" className="gap-1.5 text-xs h-7 px-2.5" asChild>
          <Link href={`/dashboard/query/${queryId}`}>
            Full audit trail
            <ExternalLink size={11} />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}
