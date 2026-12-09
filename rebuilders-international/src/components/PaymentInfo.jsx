import { Banknote, Landmark, Smartphone, MessageCircle } from "lucide-react";
import useSettings from "../hooks/useSettings";
import Reveal, { RevealItem, Stagger } from "./Reveal";
import CardRow from "./CardRow";
import Button from "./Button";

const icons = [Smartphone, Smartphone, Landmark];

/** Static payment details. There is no payment integration on purpose. */
export default function PaymentInfo({ id = "how-to-pay" }) {
  const { payment, whatsappLink, hasWhatsapp } = useSettings();
  if (!payment.methods?.length) return null; // nothing added in the dashboard yet
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <div className="container-x">
        <Reveal>
          <div className=" bg-brand-mist p-8 sm:p-12">
            <div className="flex items-center gap-3 text-brand-purple"><Banknote /><span className="font-bold uppercase tracking-widest text-sm">How to pay</span></div>
            <h2 className="section-title mt-3">Pay directly <span className="text-brand-purple">Select your preferred payment method</span></h2>
            <p className="mt-3 max-w-2xl text-brand-ink/70">{payment.intro}</p>
            <CardRow cols="md:grid-cols-3" className="mt-8" bleed={false}>
              {payment.methods.map((m, i) => {
                const I = icons[i] || Banknote;
                return (
                  <RevealItem key={m.label}>
                    <div className="h-full  bg-white p-6 shadow-card">
                      <span className="grid h-11 w-11 place-items-center bg-brand-purple-soft text-brand-purple"><I size={20} /></span>
                      <h3 className="mt-4 text-lg font-extrabold">{m.label}</h3>
                      <ul className="mt-2 space-y-1 text-brand-ink/80">{m.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                    </div>
                  </RevealItem>
                );
              })}
            </CardRow>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {payment.proofNote && <p className="font-medium">{payment.proofNote}</p>}
              {hasWhatsapp && <Button href={whatsappLink("Hello, I have made a payment. Here is my proof of payment.")} variant="outline">
                <MessageCircle size={18} /> Send proof on WhatsApp
              </Button>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
