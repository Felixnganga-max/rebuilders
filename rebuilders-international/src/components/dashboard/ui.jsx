import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { ImagePlus, Trash2, X } from "lucide-react";

/* ---------- small building blocks used across the dashboard ---------- */

const btnBase = "inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold transition disabled:opacity-50";
const btnVariants = {
  primary: "bg-brand-purple text-white hover:bg-brand-purple-dark",
  dark: "bg-brand-black text-white hover:bg-brand-ink",
  outline: "border border-brand-ink/15 bg-white text-brand-ink hover:border-brand-purple hover:text-brand-purple",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "text-brand-ink/70 hover:bg-brand-ink/5",
};

export function Btn({ variant = "primary", className = "", children, ...rest }) {
  return (
    <button type="button" className={`${btnBase} ${btnVariants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-brand-ink/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Card({ title, description, children, className = "", actions }) {
  return (
    <section className={`border border-brand-ink/10 bg-white ${className}`}>
      {(title || actions) && (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-ink/10 px-5 py-4">
          <div>
            <h2 className="font-extrabold">{title}</h2>
            {description && <p className="text-sm text-brand-ink/60">{description}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Label({ children, hint }) {
  return (
    <span className="mb-1.5 block text-sm font-bold">
      {children}
      {hint && <span className="ml-2 text-xs font-normal text-brand-ink/50">{hint}</span>}
    </span>
  );
}

/* ---------- slide-over panel and confirm dialog ---------- */

export function SlideOver({ open, title, onClose, children, footer }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-brand-black/50"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-brand-ink/10 px-6 py-4">
              <h2 className="text-lg font-extrabold">{title}</h2>
              <button type="button" onClick={onClose} aria-label="Close" className="p-2 hover:bg-brand-ink/5">
                <X size={20} />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <footer className="flex justify-end gap-3 border-t border-brand-ink/10 px-6 py-4">{footer}</footer>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({ open, title, message, confirmLabel = "Delete", onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center p-5">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-black/50" onClick={onCancel} />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="relative w-full max-w-sm bg-white p-6 shadow-2xl"
          >
            <h2 className="text-lg font-extrabold">{title}</h2>
            <p className="mt-2 text-sm text-brand-ink/70">{message}</p>
            <div className="mt-6 flex justify-end gap-3">
              <Btn variant="outline" onClick={onCancel}>Cancel</Btn>
              <Btn variant="danger" onClick={onConfirm}><Trash2 size={16} /> {confirmLabel}</Btn>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------- image upload (resizes in the browser so it stays light) ---------- */

export function fileToResizedDataUrl(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, maxWidth / image.naturalWidth);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageField({ value, onChange, label = "Image" }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Please choose an image file.");
    if (file.size > 8 * 1024 * 1024) return toast.error("Image is too large (max 8MB).");
    setBusy(true);
    try {
      onChange(await fileToResizedDataUrl(file));
    } catch {
      toast.error("Could not read that image.");
    }
    setBusy(false);
  };

  return (
    <div>
      <Label>{label}</Label>
      <div className="flex gap-4">
        <div className="grid h-24 w-32 shrink-0 place-items-center overflow-hidden border border-dashed border-brand-ink/25 bg-brand-mist text-brand-ink/40">
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus size={28} />}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input ref={ref} type="file" accept="image/*" onChange={onFile} className="hidden" />
          <div className="flex flex-wrap gap-2">
            <Btn variant="outline" onClick={() => ref.current?.click()} disabled={busy}>
              <ImagePlus size={16} /> {busy ? "Processing..." : value ? "Replace" : "Upload"}
            </Btn>
            {value && <Btn variant="ghost" onClick={() => onChange("")}>Remove</Btn>}
          </div>
          <input
            className="input !py-2 text-sm"
            placeholder="or paste an image link (https://...)"
            value={value && !value.startsWith("data:") ? value : ""}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
