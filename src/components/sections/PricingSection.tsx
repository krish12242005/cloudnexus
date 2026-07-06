"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { pricingPlans } from "@/lib/data/site-data";

type PlanCategory = keyof typeof pricingPlans;

const tabs: { key: PlanCategory; label: string }[] = [
  { key: "cloudHosting", label: "Cloud Hosting" },
  { key: "webDevelopment", label: "Web Development" },
  { key: "managedCloud", label: "Managed Cloud" },
  { key: "enterprise", label: "Enterprise" },
];

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<PlanCategory>("cloudHosting");
  const plans = pricingPlans[activeTab];

  return (
    <section id="pricing" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Pricing
          </span>
          <h2 className="section-title mt-2">
            Affordable <span className="gradient-text">Plans</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Transparent, startup-friendly pricing designed for businesses of all sizes.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-10 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-primary text-white shadow-glow"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <div
                className={`relative h-full rounded-2xl border p-8 transition-all ${
                  plan.highlighted
                    ? "border-primary/50 bg-primary/5 shadow-glow"
                    : "border-white/10 bg-white/5"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                    Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
                <div className="mt-6">
                  <span className="font-display text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">{plan.period}</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                      <Check className="h-4 w-4 shrink-0 text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border border-white/20 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  Get Started
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
