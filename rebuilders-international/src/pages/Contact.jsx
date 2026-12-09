import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import useSettings from "../hooks/useSettings";
import { api } from "../lib/api";
import { assets } from "../assets/assets";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import Icon from "../components/Icon";
import PaymentInfo from "../components/PaymentInfo";

export default function Contact() {
  const { site, socials, whatsappLink, hasWhatsapp } = useSettings();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api("/messages", { method: "POST", body: form });
      toast.success("Message sent! We will get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const info = [
    { icon: MapPin, label: "Visit", value: site.location },
    { icon: Phone, label: "Call", value: site.phone },
    { icon: Mail, label: "Email", value: site.email },
  ].filter((i) => i.value);

  return (
    <>
      <PageHero image={assets.reb10} pill="Contact" title="Let's start a" highlight="conversation" text="Questions about a program, a booking or a book order? Reach out and we will respond quickly." />
      <section className="py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal from="left" className="space-y-5">
            {info.map(({ icon: I, label, value }) => (
              <div key={label} className="flex items-center gap-4  bg-brand-mist p-5">
                <span className="grid h-12 w-12 place-items-center bg-brand-purple text-white"><I size={20} /></span>
                <div><p className="text-sm text-brand-ink/60">{label}</p><p className="font-bold">{value}</p></div>
              </div>
            ))}
            {hasWhatsapp && <Button href={whatsappLink()} className="w-full"><MessageCircle size={18} /> Chat on WhatsApp</Button>}
            <div className="flex gap-3 pt-2">
              {socials.filter((s) => s.href).map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                  className="grid h-11 w-11 place-items-center border border-brand-purple/20 transition hover:-translate-y-1 hover:bg-brand-purple hover:text-white">
                  <Icon name={s.id} size={18} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal from="right">
            <form onSubmit={submit} className="space-y-4  bg-white p-8 shadow-card">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-sm font-bold">Name</span><input required className="input" value={form.name} onChange={set("name")} /></label>
                <label className="block"><span className="mb-1 block text-sm font-bold">Email</span><input required type="email" className="input" value={form.email} onChange={set("email")} /></label>
              </div>
              <label className="block"><span className="mb-1 block text-sm font-bold">Subject</span><input required className="input" value={form.subject} onChange={set("subject")} /></label>
              <label className="block"><span className="mb-1 block text-sm font-bold">Message</span><textarea required rows={5} className="input" value={form.message} onChange={set("message")} /></label>
              <Button type="submit"><Send size={18} /> Send Message</Button>
            </form>
          </Reveal>
        </div>
      </section>
      <PaymentInfo />
    </>
  );
}
