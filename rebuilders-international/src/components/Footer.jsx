import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, socials } from "../lib/siteConfig";
import { services } from "../lib/mockData";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-black text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-purple/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-pink/20 blur-3xl" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <Reveal from="left">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white font-display text-lg font-extrabold text-gradient">R</span>
            <span className="font-display text-lg font-extrabold">Rebuilders International</span>
          </Link>
          <p className="mt-5 max-w-xs text-white/70">{site.tagline}. Coaching, mentorship and training, virtual and in person.</p>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-brand-pink" />{site.location}</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-brand-pink" />{site.phone}</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-brand-pink" />{site.email}</li>
          </ul>
          <div className="mt-6 flex gap-3">
            {socials.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-brand-gradient">
                <Icon name={s.id} size={18} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-5 text-lg font-extrabold">Quick Links</h3>
          <ul className="space-y-3 text-white/70">
            {[["/about", "About Us"], ["/books", "Books"], ["/blog", "Blog"], ["/contact", "Contact"], ["/login", "Log In"]].map(([to, l]) => (
              <li key={to}><Link to={to} className="transition hover:text-brand-pink">{l}</Link></li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-5 text-lg font-extrabold">What We Do</h3>
          <ul className="space-y-3 text-white/70">
            {services.map((s) => (
              <li key={s.id}><Link to={s.path} className="transition hover:text-brand-pink">{s.title}</Link></li>
            ))}
          </ul>
        </Reveal>

        <Reveal from="right" delay={0.3}>
          <h3 className="mb-5 text-lg font-extrabold">Working Hours</h3>
          <ul className="space-y-4">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                <span className="font-bold">{h.days}</span>
                <span className="text-white/70">{h.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-sm text-white/50">
        &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
