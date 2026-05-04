"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, Copy, Check } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import MarkdownContent from "@/components/ui/MarkdownContent";
import type { AIResponse } from "@/types";

const MODEL_CONFIG: Record<string, { color: string; dot: string }> = {
  chatgpt: { color: "text-emerald-400", dot: "bg-emerald-500" },
  claude:  { color: "text-purple-400",  dot: "bg-purple-500"  },
  gemini:  { color: "text-blue-400",    dot: "bg-blue-500"    },
};

function ConfidenceBar({ score, delay }: { score: number; delay: number }) {
  const color =
    score >= 90 ? "bg-emerald-500" : score >= 80 ? "bg-amber-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 rounded-full bg-slate-800 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.9, ease: "easeOut", delay }}
        />
      </div>
      <span className="text-xs tabular-nums text-slate-400">{score}%</span>
    </div>
  );
}

interface AIResponseCardProps {
  response: AIResponse;
  isLoading?: boolean;
  index: number;
}

export default function AIResponseCard({ response, isLoading, index }: AIResponseCardProps) {
  const config = MODEL_CONFIG[response.model];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(response.response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="rounded-lg border border-slate-800 p-6 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Skeleton className="w-6 h-6 rounded-full" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-5/6" />
        </div>
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-1 w-full rounded-full" />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12 }}
      className="rounded-lg border border-slate-800 p-6 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${config.dot}`} />
          <span className={`text-sm font-medium ${config.color}`}>
            {response.modelLabel}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            title="Copy response"
            className="w-6 h-6 flex items-center justify-center rounded text-slate-600 hover:text-slate-300 hover:bg-slate-800 transition-colors"
          >
            {copied
              ? <Check size={11} className="text-emerald-400" />
              : <Copy size={11} />
            }
          </button>
          <Badge variant="secondary" className="text-xs gap-1">
            <CheckCircle2 size={9} className="text-emerald-400" />
            Done
          </Badge>
          <span className="flex items-center gap-1 text-xs text-slate-600">
            <Clock size={10} />
            {response.processingTime}s
          </span>
        </div>
      </div>

      {/* Response */}
      <div className="flex-1 overflow-y-auto max-h-72">
        <MarkdownContent content={response.response} />
      </div>

      {/* Confidence */}
      <div className="space-y-1.5">
        <span className="text-xs text-slate-600">Confidence</span>
        <ConfidenceBar score={response.confidence} delay={0.5 + index * 0.12} />
      </div>
    </motion.div>
  );
}
