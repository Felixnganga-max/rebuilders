import { Link } from "react-router-dom";
import { CalendarCheck, Clock, MapPin, ArrowRight } from "lucide-react";
import { calendly, whatsappLink } from "../lib/siteConfig";
import useCalendly from "../hooks/useCalendly";
import Button from "./Button";
import Icon from "./Icon";

export function ProgramCard({ p }) {
  const { open } = useCalendly();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-2">
      <div className="relative h-40 bg-brand-gradient">
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{p.tag}</span>
        <Icon name="Layers" size={64} className="absolute bottom-4 right-4 text-white/30 transition group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-4 text-sm text-brand-ink/70">
          <span className="flex items-center gap-1.5"><Clock size={15} />{p.duration}</span>
          <span className="flex items-center gap-1.5"><MapPin size={15} />{p.mode}</span>
        </div>
        <h3 className="mt-3 text-xl font-extrabold">{p.title}</h3>
        <p className="mt-2 flex-1 text-brand-ink/70">{p.text}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="font-display text-lg font-extrabold text-brand-purple">{p.price}</span>
          <Button onClick={() => open(calendly.programs)} className="!px-4 !py-2 text-sm"><CalendarCheck size={16} /> Book</Button>
        </div>
      </div>
    </article>
  );
}

export function BookCard({ b }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl bg-white p-5 shadow-card transition hover:-translate-y-2">
      <div className={`relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${b.color} p-6 text-center text-white`}>
        <div className="absolute inset-y-0 left-0 w-3 bg-black/20" />
        {b.tag && <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{b.tag}</span>}
        <h3 className="font-display text-2xl font-extrabold leading-tight">{b.title}</h3>
        <span className="absolute bottom-4 text-xs font-bold uppercase tracking-[0.25em] text-white/80">Doris</span>
      </div>
      <p className="mt-4 flex-1 text-sm text-brand-ink/70">{b.blurb}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg font-extrabold text-brand-purple">{b.price}</span>
        <Button href={whatsappLink(`Hello, I would like to order the book "${b.title}".`)} variant="outline" className="!px-4 !py-2 text-sm">
          Order
        </Button>
      </div>
    </article>
  );
}

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="group block h-full overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-2">
      <div className="relative h-44 bg-gradient-to-br from-brand-black via-brand-purple-dark to-brand-pink">
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{post.category}</span>
      </div>
      <div className="p-6">
        <p className="text-sm text-brand-ink/60">{post.date} &middot; {post.readTime}</p>
        <h3 className="mt-2 text-xl font-extrabold group-hover:text-brand-purple">{post.title}</h3>
        <p className="mt-2 text-brand-ink/70">{post.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-brand-purple">Read more <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
