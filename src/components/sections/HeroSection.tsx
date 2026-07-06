"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Server,
  Network,
  CloudCog,
} from "lucide-react";

const floatingIcons = [
  { Icon: Server, x: "10%", y: "20%", delay: 0 },
  { Icon: Network, x: "85%", y: "15%", delay: 0.5 },
  { Icon: CloudCog, x: "75%", y: "70%", delay: 1 },
  { Icon: Server, x: "15%", y: "75%", delay: 1.5 },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24">
      <div className="aurora-bg absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark" />

      {floatingIcons.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: x, top: y }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <Icon className="h-6 w-6 text-primary/60" />
          </div>
        </motion.div>
      ))}

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center md:px-8 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Launched 2026 — Fresh Talent, Modern Solutions
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
        >
          Transform Your Business with{" "}
          <span className="gradient-text">Secure Cloud, Scalable Applications</span> &amp;
          Next-Generation Technology.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-3xl text-lg text-slate-400 md:text-xl"
        >
          CloudNexus Technologies helps businesses build, migrate, secure and scale modern
          digital infrastructure using AWS, Cloud Computing and Custom Software Development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a href="#contact" className="btn-primary group">
            Get Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="btn-secondary group">
            <Calendar className="h-4 w-4" />
            Schedule a Meeting
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mt-20 w-full max-w-4xl"
        >
          <div className="glass-card overflow-hidden p-1">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-dark-200 to-dark-300">
              <svg viewBox="0 0 800 400" className="h-full w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0066FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <rect width="800" height="400" fill="url(#cloudGrad)" />
                <motion.g
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <ellipse cx="200" cy="150" rx="80" ry="40" fill="#0066FF" opacity="0.2" />
                  <ellipse cx="250" cy="140" rx="60" ry="35" fill="#0066FF" opacity="0.15" />
                  <ellipse cx="160" cy="145" rx="50" ry="30" fill="#0066FF" opacity="0.15" />
                </motion.g>
                <motion.g
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                >
                  <ellipse cx="600" cy="120" rx="70" ry="35" fill="#00D4FF" opacity="0.2" />
                  <ellipse cx="650" cy="110" rx="55" ry="30" fill="#00D4FF" opacity="0.15" />
                </motion.g>
                {[100, 200, 300, 400, 500, 600, 700].map((x, i) => (
                  <motion.rect
                    key={i}
                    x={x}
                    y={250}
                    width="60"
                    height="80"
                    rx="4"
                    fill="#0066FF"
                    opacity="0.15"
                    animate={{ opacity: [0.15, 0.3, 0.15] }}
                    transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                  />
                ))}
                <motion.path
                  d="M 100 290 Q 400 200 700 290"
                  stroke="#00D4FF"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.3"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  strokeDasharray="10 5"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="rounded-xl border border-white/10 bg-dark/60 px-6 py-3 text-sm text-slate-300 backdrop-blur-sm">
                  AWS Cloud Architecture Visualization
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
