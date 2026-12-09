import { CalendarCheck, Clock, Lock, MapPin } from "lucide-react";
import useSettings from "../hooks/useSettings";
import useContent from "../hooks/useContent";
import useCalendly from "../hooks/useCalendly";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Reveal, { RevealItem, Stagger } from "../components/Reveal";
import CardRow from "../components/CardRow";
import { ProgramCard } from "../components/cards";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Photo from "../components/Photo";
import { img } from "../lib/images";
import PaymentInfo from "../components/PaymentInfo";
import EmptyState from "../components/EmptyState";

// One page, three anchored sections. Navbar links go to /what-we-do#programs etc.
export default function WhatWeDo() {
  const { open } = useCalendly();
  const { calendly, counseling: counselingDetails } = useSettings();
  const { programs, consultations: consultationTopics, counseling: counselingTopics } = useContent();
  return (
    <>
      <PageHero image={img.gesture} pill="What We Do" title="Programs, consultations and" highlight="counseling" text="Choose the support that fits where you are. Everything can be booked online and delivered virtually or in person." />

      {/* PROGRAMS */}
      <section id="programs" className="scroll-mt-20 py-24">
        <div className="container-x">
          <SectionHeading pill="Programs" title="Structured programs for" highlight="lasting change" text="Training and mentorship programs for corporates, students and the general public." />
          {programs.length === 0 ? <EmptyState className="mt-12" title="No programs yet" text="Programs will be listed here soon." /> : (
          <CardRow cols="md:grid-cols-2 lg:grid-cols-3" className="mt-12">
            {programs.map((p) => <RevealItem key={p.id}><ProgramCard p={p} /></RevealItem>)}
          </CardRow>)}
        </div>
      </section>

      {/* CONSULTATIONS */}
      <section id="consultations" className="scroll-mt-20 bg-brand-mist py-24">
        <div className="container-x">
          <SectionHeading pill="Consultations" title="One-on-one" highlight="expert guidance" text="Bring a specific challenge. Leave with a clear plan." />
          {consultationTopics.length === 0 ? <EmptyState className="mt-12" title="No consultation topics yet" text="Topics will be listed here soon." /> : (
          <CardRow cols="md:grid-cols-2 lg:grid-cols-3" className="mt-12">
            {consultationTopics.map((c) => (
              <RevealItem key={c.id}>
                <div className="group flex h-full flex-col overflow-hidden bg-white shadow-card transition hover:-translate-y-2">
                  <div className="relative">
                    <Photo src={c.image} alt={c.title} className="h-44 w-full" imgClassName="transition duration-500 group-hover:scale-105" />
                    <span className="absolute -bottom-6 left-6 grid h-12 w-12 place-items-center bg-brand-purple text-white"><Icon name={c.icon} size={22} /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-7 pt-10">
                    <h3 className="text-xl font-extrabold">{c.title}</h3>
                    <p className="mt-2 flex-1 text-brand-ink/70">{c.text}</p>
                    <div className="mt-5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1.5 text-brand-ink/70"><Clock size={15} />{c.duration}</span>
                      <span className="font-display text-lg font-extrabold text-brand-purple">{c.price}</span>
                    </div>
                    <Button onClick={() => open(calendly.consultations)} variant="outline" className="mt-5 w-full"><CalendarCheck size={16} /> Book Consultation</Button>
                  </div>
                </div>
              </RevealItem>
            ))}
          </CardRow>)}
        </div>
      </section>

      {/* COUNSELING */}
      <section id="counseling" className="scroll-mt-20 py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading pill="Counseling Sessions" title="A safe space to" highlight="heal and grow" text="Professional, compassionate counseling in a confidential setting." />
            <Reveal delay={0.1} className="mt-8 space-y-3 text-brand-ink/80">
              {counselingDetails.duration && <p className="flex items-center gap-3"><Clock className="text-brand-purple" size={20} />{counselingDetails.duration} per session</p>}
              {counselingDetails.modes && <p className="flex items-center gap-3"><MapPin className="text-brand-purple" size={20} />{counselingDetails.modes}</p>}
              {counselingDetails.note && <p className="flex items-center gap-3"><Lock className="text-brand-purple" size={20} />{counselingDetails.note}</p>}
              {counselingDetails.price && <p className="font-display text-2xl font-extrabold text-brand-purple">{counselingDetails.price}</p>}
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button onClick={() => open(calendly.counseling)}><CalendarCheck size={18} /> Book a Counseling Session</Button>
            </Reveal>
            <Reveal from="left" delay={0.2} className="mt-10">
              <Photo src={img.counselor} alt="A counseling session in progress" className="h-72 w-full shadow-card" />
            </Reveal>
          </div>
          {counselingTopics.length === 0 ? <EmptyState title="No counseling topics yet" text="Topics will be listed here soon." /> : (
          <CardRow cols="md:grid-cols-2">
            {counselingTopics.map((s) => (
              <RevealItem key={s.id} from="right">
                <div className="h-full  bg-brand-mist p-6 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="grid h-12 w-12 place-items-center bg-white text-brand-purple shadow"><Icon name={s.icon || "Sparkles"} size={22} /></span>
                  <h3 className="mt-4 font-extrabold">{s.title}</h3>
                  <p className="mt-1 text-sm text-brand-ink/70">{s.text}</p>
                </div>
              </RevealItem>
            ))}
          </CardRow>)}
        </div>
      </section>

      <PaymentInfo />
    </>
  );
}
