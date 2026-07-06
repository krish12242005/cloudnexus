"use client";

import {
  Server,
  HardDrive,
  Database,
  Network,
  Key,
  Globe,
  Zap,
  Shuffle,
  TrendingUp,
  Eye,
  Archive,
  LucideIcon,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { awsServices } from "@/lib/data/site-data";

const iconMap: Record<string, LucideIcon> = {
  server: Server,
  "hard-drive": HardDrive,
  database: Database,
  network: Network,
  key: Key,
  globe: Globe,
  zap: Zap,
  shuffle: Shuffle,
  "trending-up": TrendingUp,
  eye: Eye,
  archive: Archive,
};

export default function AwsSection() {
  return (
    <section id="aws" className="section-padding relative overflow-hidden">
      <div className="aurora-bg absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            AWS Cloud
          </span>
          <h2 className="section-title mt-2">
            AWS Architecture <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Core AWS services we work with to build secure, scalable cloud infrastructure.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-12" delay={0.2}>
          <div className="glass-card mx-auto max-w-3xl p-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {["Route 53", "CloudFront", "Load Balancer", "EC2", "RDS", "S3", "VPC", "IAM"].map(
                (service, i) => (
                  <div key={service} className="flex items-center gap-2">
                    <span className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                      {service}
                    </span>
                    {i < 7 && <span className="text-slate-600">→</span>}
                  </div>
                )
              )}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awsServices.map((service, i) => {
            const Icon = iconMap[service.icon] || Server;
            return (
              <ScrollReveal key={service.name} delay={(i % 3) * 0.05}>
                <div className="glass-card-hover group h-full p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF9900]/20">
                      <Icon className="h-5 w-5 text-[#FF9900]" />
                    </div>
                    <h3 className="font-semibold text-white">{service.name}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{service.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
