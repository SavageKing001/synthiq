"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_TIERS } from "@/lib/mock-data";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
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
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-medium text-slate-50 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-base text-slate-400 max-w-xl mx-auto">
            Start free. Scale when you need it.
          </p>
        </motion.div>

        {/* Tiers */}
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {PRICING_TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`relative rounded-lg p-7 flex flex-col gap-6 ${
                tier.highlighted
                  ? "bg-transparent border-2 border-purple-600"
                  : "bg-transparent border border-slate-800"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-purple-600 text-white text-xs font-medium px-3 py-0.5 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-3">
                  {tier.name}
                </h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-medium text-slate-50">{tier.price}</span>
                  {tier.period && (
                    <span className="text-slate-400 text-sm mb-1.5">{tier.period}</span>
                  )}
                </div>
                <p className="text-sm text-slate-400">{tier.description}</p>
              </div>

              <ul className="flex flex-col gap-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check
                      size={14}
                      className={`mt-0.5 shrink-0 ${
                        tier.highlighted ? "text-purple-400" : "text-emerald-500"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.highlighted ? "default" : "outline"}
                className="w-full"
                asChild
              >
                <Link href="/dashboard">{tier.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-sm text-slate-500 mt-8"
        >
          No credit card required to start. Cancel anytime.
        </motion.p>
      </div>
    </section>
  );
}
