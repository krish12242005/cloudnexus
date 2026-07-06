"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { technologies } from "@/lib/data/site-data";

const categories = [
  { key: "frontend" as const, label: "Frontend", color: "from-blue-500 to-cyan-400" },
  { key: "backend" as const, label: "Backend", color: "from-green-500 to-emerald-400" },
  { key: "databases" as const, label: "Databases", color: "from-orange-500 to-amber-400" },
  { key: "cloud" as const, label: "Cloud & DevOps", color: "from-purple-500 to-pink-400" },
];

export default function TechnologiesSection() {
  return (
    <section id="technologies" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Tech Stack
          </span>
          <h2 className="section-title mt-2">
            Technologies We <span className="gradient-text">Work With</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Modern, industry-standard tools we use to build reliable solutions.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.key} delay={i * 0.1}>
              <div className="glass-card p-8">
                <h3 className={`mb-6 inline-block bg-gradient-to-r ${cat.color} bg-clip-text text-lg font-bold text-transparent`}>
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {technologies[cat.key].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-primary/30 hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
