import { Banknote, Landmark, Smartphone, MessageCircle } from "lucide-react";
import { payment, whatsappLink } from "../lib/siteConfig";
import Reveal, { RevealItem, Stagger } from "./Reveal";
import Button from "./Button";

const icons = [Smartphone, Smartphone, Landmark];

/** Static payment details. There is no payment integration on purpose. */
export default function PaymentInfo({ id = "how-to-pay" }) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <div className="container-x">
        <Reveal>
          <div className="rounded-3xl bg-brand-mist p-8 sm:p-12">
            <div className="flex items-center gap-3 text-brand-purple"><Banknote /><span className="font-bold uppercase tracking-widest text-sm">How to pay</span></div>
            <h2 className="section-title mt-3">Pay directly, <span className="text-gradient">book with confidence</span></h2>
            <p className="mt-3 max-w-2xl text-brand-ink/70">{payment.intro}</p>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
              {payment.methods.map((m, i) => {
                const I = icons[i] || Banknote;
                return (
                  <RevealItem key={m.label}>
                    <div className="h-full rounded-2xl bg-white p-6 shadow-card">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-purple-soft text-brand-purple"><I size={20} /></span>
                      <h3 className="mt-4 text-lg font-extrabold">{m.label}</h3>
                      <ul className="mt-2 space-y-1 text-brand-ink/80">{m.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                    </div>
                  </RevealItem>
                );
              })}
            </Stagger>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <p className="font-medium">{payment.proofNote}</p>
              <Button href={whatsappLink("Hello, I have made a payment. Here is my proof of payment.")} variant="outline">
                <MessageCircle size={18} /> Send proof on WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
