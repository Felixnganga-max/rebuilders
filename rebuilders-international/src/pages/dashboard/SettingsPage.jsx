import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import useContent from "../../hooks/useContent";
import { Btn, Card, ConfirmDialog, Label, PageHeader } from "../../components/dashboard/ui";

function Text({ label, hint, value, onChange, type = "text", rows }) {
  return (
    <div>
      <Label hint={hint}>{label}</Label>
      {rows ? (
        <textarea className="input" rows={rows} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="input" type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

/** Wraps a settings section with its own draft state and Save button. */
function Section({ title, description, initial, section, children }) {
  const { updateSettings } = useContent();
  const [draft, setDraft] = useState(initial);
  useEffect(() => setDraft(initial), [initial]); // refresh after save or reset
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  const save = (e) => {
    e.preventDefault();
    updateSettings(section, draft);
    toast.success(`${title} saved`);
  };
  return (
    <Card title={title} description={description}>
      <form onSubmit={save} className="space-y-4">
        {children(draft, setDraft)}
        <div className="flex justify-end pt-2">
          <Btn type="submit" disabled={!dirty}>Save changes</Btn>
        </div>
      </form>
    </Card>
  );
}

export default function SettingsPage() {
  const { settings, resetAll } = useContent();
  const [confirmReset, setConfirmReset] = useState(false);
  const { site, calendly, socials, payment, counseling } = settings;

  return (
    <>
      <PageHeader title="Site settings" description="Contact details, booking links, social links and payment instructions used across the website." />

      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="Contact details" description="Shown in the footer and on the Contact page." initial={site} section="site">
          {(d, set) => (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Text label="Phone" value={d.phone} onChange={(v) => set({ ...d, phone: v })} />
                <Text label="WhatsApp number" hint="digits only, with country code" value={d.whatsapp} onChange={(v) => set({ ...d, whatsapp: v })} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Text label="Email" type="email" value={d.email} onChange={(v) => set({ ...d, email: v })} />
                <Text label="Location" value={d.location} onChange={(v) => set({ ...d, location: v })} />
              </div>
              <div>
                <Label>Working hours</Label>
                <div className="space-y-2">
                  {d.hours.map((h, i) => (
                    <div key={i} className="flex gap-2">
                      <input className="input" aria-label="Days" value={h.days} onChange={(e) => set({ ...d, hours: d.hours.map((x, j) => (j === i ? { ...x, days: e.target.value } : x)) })} />
                      <input className="input" aria-label="Time" value={h.time} onChange={(e) => set({ ...d, hours: d.hours.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)) })} />
                      <button type="button" aria-label="Remove row" onClick={() => set({ ...d, hours: d.hours.filter((_, j) => j !== i) })} className="p-2 text-brand-ink/50 hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
                    </div>
                  ))}
                  <Btn variant="outline" onClick={() => set({ ...d, hours: [...d.hours, { days: "", time: "" }] })}><Plus size={16} /> Add row</Btn>
                </div>
              </div>
            </>
          )}
        </Section>

        <Section title="Booking links (Calendly)" description="Each Book button on the website opens the matching link." initial={calendly} section="calendly">
          {(d, set) => (
            <>
              <Text label="General bookings" hint="hero and banners" value={d.general} onChange={(v) => set({ ...d, general: v })} />
              <Text label="Programs" value={d.programs} onChange={(v) => set({ ...d, programs: v })} />
              <Text label="Consultations" value={d.consultations} onChange={(v) => set({ ...d, consultations: v })} />
              <Text label="Counseling sessions" value={d.counseling} onChange={(v) => set({ ...d, counseling: v })} />
            </>
          )}
        </Section>

        <Section title="Social media links" description="Icons appear in the footer and on the Contact page." initial={socials} section="socials">
          {(d, set) => d.map((s, i) => (
            <Text key={s.id} label={s.label} value={s.href} onChange={(v) => set(d.map((x, j) => (j === i ? { ...x, href: v } : x)))} />
          ))}
        </Section>

        <Section title="Counseling session details" description="Shown beside the counseling topics." initial={counseling} section="counseling">
          {(d, set) => (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Text label="Session length" value={d.duration} onChange={(v) => set({ ...d, duration: v })} />
                <Text label="Price" value={d.price} onChange={(v) => set({ ...d, price: v })} />
              </div>
              <Text label="How it is delivered" value={d.modes} onChange={(v) => set({ ...d, modes: v })} />
              <Text label="Confidentiality note" value={d.note} onChange={(v) => set({ ...d, note: v })} />
            </>
          )}
        </Section>
      </div>

      <div className="mt-6">
        <Section title="Payment instructions" description="Shown on the What We Do, Books and Contact pages. The website does not take payments: visitors pay you directly using these details." initial={payment} section="payment">
          {(d, set) => (
            <>
              <Text label="Intro text" rows={3} value={d.intro} onChange={(v) => set({ ...d, intro: v })} />
              <div className="grid gap-4 md:grid-cols-3">
                {d.methods.map((m, i) => (
                  <div key={i} className="space-y-3 border border-brand-ink/10 p-4">
                    <Text label="Method name" value={m.label} onChange={(v) => set({ ...d, methods: d.methods.map((x, j) => (j === i ? { ...x, label: v } : x)) })} />
                    <Text label="Details" hint="one line each" rows={4} value={m.lines.join("\n")} onChange={(v) => set({ ...d, methods: d.methods.map((x, j) => (j === i ? { ...x, lines: v.split("\n") } : x)) })} />
                    <Btn variant="ghost" className="!px-0 text-red-600" onClick={() => set({ ...d, methods: d.methods.filter((_, j) => j !== i) })}><Trash2 size={16} /> Remove method</Btn>
                  </div>
                ))}
              </div>
              <Btn variant="outline" onClick={() => set({ ...d, methods: [...d.methods, { label: "New method", lines: [""] }] })}><Plus size={16} /> Add payment method</Btn>
              <Text label="Note about proof of payment" value={d.proofNote} onChange={(v) => set({ ...d, proofNote: v })} />
            </>
          )}
        </Section>
      </div>

      <Card title="Demo data" description="Everything you change here is saved in this browser only, until the backend is connected." className="mt-6">
        <Btn variant="outline" onClick={() => setConfirmReset(true)}><RotateCcw size={16} /> Reset everything to the sample content</Btn>
      </Card>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all content?"
        message="This replaces every program, book, post, banner and setting with the original sample content."
        confirmLabel="Reset"
        onConfirm={() => { resetAll(); setConfirmReset(false); toast.success("Sample content restored"); }}
        onCancel={() => setConfirmReset(false)}
      />
    </>
  );
}
