import { Link } from "react-router-dom";
import { CalendarCheck, Clock, MapPin, ArrowRight } from "lucide-react";
import useSettings from "../hooks/useSettings";
import useCalendly from "../hooks/useCalendly";
import Button from "./Button";
import Photo from "./Photo";

export function ProgramCard({ p }) {
  const { open } = useCalendly();
  const { calendly } = useSettings();
  return (
    <article className="group flex h-full flex-col overflow-hidden  bg-white shadow-card transition hover:-translate-y-2">
      <div className="relative">
        <Photo src={p.image} alt={p.title} className="h-48 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
        {/* <span className="absolute left-4 top-4 bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{p.tag}</span> */}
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
  const { whatsappLink, hasWhatsapp } = useSettings();
  return (
    <article className="group flex h-full flex-col  bg-white p-5 shadow-card transition hover:-translate-y-2">
      <div className="relative grid aspect-[3/4] place-items-center overflow-hidden bg-brand-black p-6 text-center text-white">
        <Photo src={b.image} alt="" className="absolute inset-0" imgClassName="opacity-60 transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-y-0 left-0 w-3 bg-black/40" />
        {b.tag && <span className="absolute right-3 top-3 z-10 bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{b.tag}</span>}
        <h3 className="relative z-10 font-display text-2xl font-extrabold leading-tight">{b.title}</h3>
        <span className="absolute bottom-4 z-10 text-xs font-bold uppercase tracking-[0.25em] text-white/80">Doris</span>
      </div>
      <p className="mt-4 flex-1 text-sm text-brand-ink/70">{b.blurb}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-lg font-extrabold text-brand-purple">{b.price}</span>
        <Button {...(hasWhatsapp ? { href: whatsappLink(`Hello, I would like to order the book "${b.title}".`) } : { to: "/contact" })} variant="outline" className="!px-4 !py-2 text-sm">
          Order
        </Button>
      </div>
    </article>
  );
}

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.id}`} className="group block h-full overflow-hidden  bg-white shadow-card transition hover:-translate-y-2">
      <div className="relative">
        <Photo src={post.image} alt={post.title} className="h-52 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 bg-white px-3 py-1 text-xs font-extrabold text-brand-purple">{post.category}</span>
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
