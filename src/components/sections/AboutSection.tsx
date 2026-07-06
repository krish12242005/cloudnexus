"use client";

import {
  Target,
  Eye,
  Heart,
  CheckCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import {
  companyProfile,
  mission,
  vision,
  coreValues,
  whyChooseUs,
  stats,
  timeline,
} from "@/lib/data/site-data";

export default function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            About Us
          </span>
          <h2 className="section-title mt-2">
            A Passionate Startup Built by{" "}
            <span className="gradient-text">Recent Graduates</span>
          </h2>
          <p className="section-subtitle mx-auto">{companyProfile.intro}</p>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">{companyProfile.goal}</p>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="glass-card-hover p-6 text-center">
                <div className="font-display text-4xl font-bold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="glass-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white">{mission.title}</h3>
              <p className="mt-3 text-slate-400">{mission.description}</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="glass-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/20">
                <Eye className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-white">{vision.title}</h3>
              <p className="mt-3 text-slate-400">{vision.description}</p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-20">
          <h3 className="mb-8 text-center text-2xl font-bold text-white">
            Our <span className="gradient-text">Journey</span>
          </h3>
          <div className="relative">
            <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-gradient-to-b from-primary via-secondary to-purple-500 md:left-1/2 md:block md:-translate-x-1/2" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col gap-4 md:flex-row ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div
                    className={`md:w-1/2 ${
                      i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <div className="glass-card-hover p-6">
                      <span className="text-2xl font-bold text-primary">{item.year}</span>
                      <h4 className="mt-2 text-lg font-semibold text-white">{item.title}</h4>
                      <ul className="mt-3 space-y-2">
                        {item.items.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm text-slate-400">
                            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="absolute left-4 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-primary bg-dark md:left-1/2 md:block" />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-20">
          <h3 className="mb-8 text-center text-2xl font-bold text-white">
            Core <span className="gradient-text">Values</span>
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.05}>
                <div className="glass-card-hover p-6">
                  <Heart className="mb-3 h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-white">{value.title}</h4>
                  <p className="mt-2 text-sm text-slate-400">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="mt-20">
          <div className="glass-card p-8 md:p-12">
            <h3 className="text-center text-2xl font-bold text-white">
              Why Choose <span className="gradient-text">CloudNexus?</span>
            </h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
