import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import useSettings from "../hooks/useSettings";
import { services } from "../lib/mockData";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Footer() {
  const { site, socials } = useSettings();
  return (
    <footer className="relative overflow-hidden bg-brand-black text-white">
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <Reveal from="left">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center  bg-white font-display text-lg font-extrabold text-brand-purple">R</span>
            <span className="font-display text-lg font-extrabold">Rebuilders International</span>
          </Link>
          <p className="mt-5 max-w-xs text-white/70">{site.tagline}. Coaching, mentorship and training, virtual and in person.</p>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            {site.location && <li className="flex items-center gap-3"><MapPin size={16} className="text-brand-purple-light" />{site.location}</li>}
            {site.phone && <li className="flex items-center gap-3"><Phone size={16} className="text-brand-purple-light" />{site.phone}</li>}
            {site.email && <li className="flex items-center gap-3"><Mail size={16} className="text-brand-purple-light" />{site.email}</li>}
          </ul>
          <div className="mt-6 flex gap-3">
            {socials.filter((s) => s.href).map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                className="grid h-10 w-10 place-items-center bg-white/10 transition hover:-translate-y-1 hover:bg-brand-purple">
                <Icon name={s.id} size={18} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-5 text-lg font-extrabold">Quick Links</h3>
          <ul className="space-y-3 text-white/70">
            {[["/about", "About Us"], ["/books", "Books"], ["/blog", "Blog"], ["/contact", "Contact"], ["/login", "Log In"]].map(([to, l]) => (
              <li key={to}><Link to={to} className="transition hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-5 text-lg font-extrabold">What We Do</h3>
          <ul className="space-y-3 text-white/70">
            {services.map((s) => (
              <li key={s.id}><Link to={s.path} className="transition hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </Reveal>

        {site.hours?.length > 0 && <Reveal from="right" delay={0.3}>
          <h3 className="mb-5 text-lg font-extrabold">Working Hours</h3>
          <ul className="space-y-4">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 border-b border-white/10 pb-3 text-sm">
                <span className="font-bold">{h.days}</span>
                <span className="text-white/70">{h.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>}
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-sm text-white/50">
        &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
