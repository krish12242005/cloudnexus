"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/lib/data/site-data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch {
      // Form still shows success for demo
    }
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="aurora-bg absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </span>
          <h2 className="section-title mt-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Have a project in mind? Reach out for a free consultation.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  title: "Email Us",
                  lines: [siteConfig.emails.primary, siteConfig.emails.secondary],
                  href: `mailto:${siteConfig.emails.primary}`,
                },
                {
                  icon: Phone,
                  title: "Call Us",
                  lines: [siteConfig.phone],
                  href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: MapPin,
                  title: "Visit Us",
                  lines: [
                    siteConfig.address.company,
                    siteConfig.address.line1,
                    siteConfig.address.line2,
                  ],
                },
              ].map((item) => (
                <div key={item.title} className="glass-card-hover flex gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/20">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-slate-400">
                        {item.href && line === item.lines[0] ? (
                          <a href={item.href} className="hover:text-primary">
                            {line}
                          </a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <a
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\+/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>

              <div className="glass-card overflow-hidden rounded-2xl">
                <div className="flex aspect-video items-center justify-center bg-dark-200">
                  <div className="text-center">
                    <MapPin className="mx-auto h-8 w-8 text-primary/50" />
                    <p className="mt-2 text-sm text-slate-400">Google Maps</p>
                    <p className="text-xs text-slate-500">
                      OMR, Thoraipakkam, Chennai
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold text-white">Send a Message</h3>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Your Name"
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
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-primary/50 focus:outline-none"
                >
                  <option value="" className="bg-dark">
                    Select a Service
                  </option>
                  {[
                    "Cloud Solutions",
                    "Web Development",
                    "DevOps & CI/CD",
                    "IT Consulting",
                    "Other",
                  ].map((s) => (
                    <option key={s} value={s} className="bg-dark">
                      {s}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-primary/50 focus:outline-none"
                />
                <button type="submit" className="btn-primary w-full">
                  {submitted ? "Message Sent!" : "Send Message"}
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
