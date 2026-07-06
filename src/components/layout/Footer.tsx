import {
  Cloud,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data/site-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-dark-100">
      <div className="aurora-bg absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                <Cloud className="h-5 w-5 text-primary" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                Cloud<span className="text-primary">Nexus</span>
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              A passionate IT startup offering affordable cloud, DevOps, and web development
              solutions. Launched in 2026 — building our client base one project at a time.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: siteConfig.social.linkedin },
                { icon: Twitter, href: siteConfig.social.twitter },
                { icon: Github, href: siteConfig.social.github },
                { icon: Instagram, href: siteConfig.social.instagram },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-primary/30 hover:text-primary"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Services</h4>
            <ul className="space-y-2">
              {[
                "AWS Cloud Solutions",
                "DevOps & CI/CD",
                "Web Development",
                "Full Stack Development",
                "Cyber Security",
                "IT Consulting",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-primary"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <a href={`mailto:${siteConfig.emails.primary}`} className="hover:text-white">
                    {siteConfig.emails.primary}
                  </a>
                  <br />
                  <a href={`mailto:${siteConfig.emails.secondary}`} className="hover:text-white">
                    {siteConfig.emails.secondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {siteConfig.address.company}
                  <br />
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            © {currentYear} CloudNexus Technologies. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-slate-500 hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-slate-500 hover:text-primary">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
