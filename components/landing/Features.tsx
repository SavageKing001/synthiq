"use client";

import { motion } from "framer-motion";
import { GitMerge, BarChart3, ScrollText } from "lucide-react";

const features = [
  {
    icon: GitMerge,
    title: "Multi-AI Synthesis",
    description:
      "Every query runs against ChatGPT, Claude, and Gemini in parallel. Synthiq identifies consensus, reconciles divergence, and produces a single authoritative answer.",
    color: "text-purple-400",
  },
  {
    icon: BarChart3,
    title: "Confidence Scoring",
    description:
      "Each model's response is scored for confidence based on internal consistency, cross-model agreement, and known domain reliability. Know exactly how much to trust the answer.",
    color: "text-emerald-400",
  },
  {
    icon: ScrollText,
    title: "Full Audit Trail",
    description:
      "Every synthesis includes raw responses from each model, highlighted divergence points, and the reasoning chain behind the final answer. Total transparency, zero black boxes.",
    color: "text-blue-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-medium text-purple-400 uppercase tracking-widest mb-3">
            Why Synthiq
          </p>
          <h2 className="text-3xl md:text-4xl font-medium text-slate-50 mb-4">
            Higher confidence. Less noise.
          </h2>
          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Stop second-guessing single-model outputs. Synthiq turns AI answers into verifiable intelligence.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-lg border border-slate-800 bg-transparent p-7 flex flex-col gap-5"
            >
              <div className="w-10 h-10 rounded-lg border border-slate-800 flex items-center justify-center">
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <div>
                <h3 className="text-base font-medium text-slate-100 mb-2">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
