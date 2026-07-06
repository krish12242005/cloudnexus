"use client";

import {
  CloudUpload,
  Rocket,
  Server,
  ShieldCheck,
  GitBranch,
  Boxes,
  Container,
  Network,
  Shield,
  Lock,
  ShieldAlert,
  Layout,
  Database,
  Layers,
  Plug,
  HardDrive,
  Activity,
  Brain,
  MessageCircle,
  LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { services } from "@/lib/data/site-data";

const iconMap: Record<string, LucideIcon> = {
  "cloud-upload": CloudUpload,
  rocket: Rocket,
  server: Server,
  "shield-check": ShieldCheck,
  "git-branch": GitBranch,
  boxes: Boxes,
  container: Container,
  network: Network,
  shield: Shield,
  lock: Lock,
  "shield-alert": ShieldAlert,
  layout: Layout,
  database: Database,
  layers: Layers,
  plug: Plug,
  "hard-drive": HardDrive,
  activity: Activity,
  brain: Brain,
  "message-circle": MessageCircle,
};

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding relative">
      <div className="aurora-bg absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Services
          </span>
          <h2 className="section-title mt-2">
            Comprehensive <span className="gradient-text">IT Solutions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            From cloud infrastructure to web development — affordable, reliable services for
            startups and growing businesses.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Server;
            return (
              <ScrollReveal key={service.id} delay={(i % 4) * 0.05}>
                <div className="group glass-card-hover h-full p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-secondary">
                    {service.category}
                  </span>
                  <h3 className="mt-2 font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{service.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
