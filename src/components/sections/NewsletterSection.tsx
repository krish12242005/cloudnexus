"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="glass-card overflow-hidden p-8 md:p-12">
            <div className="aurora-bg absolute inset-0 opacity-30" />
            <div className="relative text-center">
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                Stay Updated with <span className="gradient-text">Cloud Tips</span>
              </h2>
              <p className="mt-3 text-slate-400">
                Subscribe to our newsletter for AWS tutorials, DevOps tips, and tech insights.
              </p>
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  {submitted ? "Subscribed!" : "Subscribe"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
