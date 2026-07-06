"use client";

import { useState } from "react";
import { MapPin, Briefcase, Gift, Send } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { careers } from "@/lib/data/site-data";

export default function CareersSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="careers" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Careers
          </span>
          <h2 className="section-title mt-2">
            Join Our <span className="gradient-text">Growing Team</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We&apos;re a startup looking for passionate engineers and interns to grow with us.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div>
            <ScrollReveal>
              <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
                <Briefcase className="h-5 w-5 text-primary" />
                Open Positions
              </h3>
              <div className="space-y-4">
                {careers.openPositions.map((job) => (
                  <div key={job.title} className="glass-card-hover p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-semibold text-white">{job.title}</h4>
                      <span className="rounded-full bg-primary/20 px-3 py-0.5 text-xs text-primary">
                        {job.type}
                      </span>
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-sm text-slate-400">
                      <MapPin className="h-3 w-3" /> {job.location}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">{job.description}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-8" delay={0.2}>
              <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
                <Gift className="h-5 w-5 text-secondary" />
                Benefits
              </h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {careers.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2 text-sm text-slate-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1}>
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white">Apply Now</h3>
              <p className="mt-2 text-sm text-slate-400">
                Send us your details and we&apos;ll get back to you.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <select
                  required
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-primary/50 focus:outline-none"
                >
                  <option value="" className="bg-dark">
                    Select Position
                  </option>
                  {careers.openPositions.map((job) => (
                    <option key={job.title} value={job.title} className="bg-dark">
                      {job.title}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Tell us about yourself..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <button type="submit" className="btn-primary w-full">
                  {submitted ? "Application Sent!" : "Submit Application"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
