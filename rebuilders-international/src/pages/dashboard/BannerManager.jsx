import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Trash2, Upload } from "lucide-react";
import useContent from "../../hooks/useContent";
import { BANNER_RULES as R } from "../../lib/mockData";
import { Btn, Card, ConfirmDialog, Label, PageHeader } from "../../components/dashboard/ui";

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => resolve({ src: reader.result, width: image.naturalWidth, height: image.naturalHeight });
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/** Returns an error string, or "" when the file meets every banner rule. */
function validateBanner(file, dims) {
  if (!R.types.includes(file.type)) return "Use a PNG, JPG or WebP image.";
  if (file.size > R.maxMB * 1024 * 1024) return `File is too large. Maximum is ${R.maxMB}MB.`;
  if (dims.width < R.width / 2) return `Image is too small. Minimum width is ${R.width / 2}px.`;
  const ratio = dims.width / dims.height;
  if (Math.abs(ratio - R.ratio) / R.ratio > 0.03) {
    return `Wrong shape (${dims.width} x ${dims.height}). Banners must be 6:1, for example ${R.width} x ${R.height}px.`;
  }
  return "";
}

/** Text field that edits locally and saves to the server when you click away (not on every keystroke). */
function EditableText({ value, onSave, label, className }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  return (
    <input
      className={className}
      value={text}
      aria-label={label}
      onChange={(e) => setText(e.target.value)}
      onBlur={() => text.trim() && text !== value && onSave(text)}
    />
  );
}

export default function BannerManager() {
  const { banners, addBanner, removeBanner, toggleBanner, updateItem } = useContent();
  const [title, setTitle] = useState("");
  const [href, setHref] = useState("/what-we-do#programs");
  const [deleting, setDeleting] = useState(null);
  const fileRef = useRef(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dims = await readImage(file);
      const err = validateBanner(file, dims);
      if (err) return toast.error(err);
      await addBanner({ title: title || file.name, href: href || "/", image: dims.src });
      setTitle("");
      toast.success("Banner uploaded and set live");
    } catch (err) {
      toast.error(err.message || "Could not read that image.");
    }
  };

  const live = banners.find((b) => b.active);
  const run = (promise, ok) => promise.then(() => ok && toast.success(ok)).catch((e) => toast.error(e.message));

  return (
    <>
      <PageHeader
        title="Ad banners"
        description="Upload a banner that floats at the bottom of the website. Only one banner is live at a time. Visitors can close it."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <Card title="Upload a new banner">
          <div className="space-y-4">
            <div>
              <Label>Name (for your reference)</Label>
              <input className="input" placeholder="e.g. December leadership offer" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <Label hint="where visitors go when they tap it">Link</Label>
              <input className="input" placeholder="/what-we-do#programs or https://..." value={href} onChange={(e) => setHref(e.target.value)} />
            </div>
            <input ref={fileRef} type="file" accept={R.types.join(",")} onChange={onFile} className="hidden" />
            <Btn onClick={() => fileRef.current?.click()} className="w-full"><Upload size={16} /> Choose image and upload</Btn>
            <div className="bg-brand-purple-soft p-4 text-sm text-brand-ink/80">
              <p className="font-bold text-brand-purple">Banner rules</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Shape <strong>6:1</strong> (wide). Best size <strong>{R.width} x {R.height}px</strong>.</li>
                <li>At least {R.width / 2}px wide, no bigger than {R.maxMB}MB.</li>
                <li>PNG, JPG or WebP.</li>
                <li>Keep text and logos in the middle. Edges may be trimmed on small phones.</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card title="Live preview" description={live ? `Showing: ${live.title}` : "No banner is live right now"}>
          <div className="aspect-[6/1] w-full overflow-hidden bg-brand-purple">
            {live && (live.image ? <img src={live.image} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center px-4 text-center text-sm font-extrabold text-white sm:text-lg">{live.title}</div>)}
          </div>
          <p className="mt-3 text-sm text-brand-ink/60">This is exactly how the banner is cropped on the website.</p>
        </Card>
      </div>

      <Card title={`All banners (${banners.length})`} className="mt-6 [&>div]:!p-0">
        {banners.length === 0 ? (
          <p className="px-5 py-12 text-center text-brand-ink/60">No banners yet. Upload one above.</p>
        ) : (
          <ul className="divide-y divide-brand-ink/10">
            {banners.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="aspect-[6/1] w-40 shrink-0 overflow-hidden bg-brand-purple sm:w-56">
                  {b.image && <img src={b.image} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <EditableText
                    className="w-full truncate bg-transparent font-bold outline-none focus:underline"
                    value={b.title}
                    label="Banner name"
                    onSave={(v) => run(updateItem("banners", b.id, { title: v }), "Banner updated")}
                  />
                  <EditableText
                    className="w-full truncate bg-transparent text-sm text-brand-ink/60 outline-none focus:underline"
                    value={b.href}
                    label="Banner link"
                    onSave={(v) => run(updateItem("banners", b.id, { href: v }), "Banner updated")}
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
                  <input type="checkbox" checked={!!b.active} onChange={() => run(toggleBanner(b.id))} className="h-4 w-4 accent-brand-purple" />
                  {b.active ? "Live" : "Off"}
                </label>
                <button type="button" onClick={() => setDeleting(b)} aria-label={`Delete ${b.title}`} className="p-2 text-brand-ink/60 transition hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <ConfirmDialog
        open={!!deleting}
        title="Delete this banner?"
        message={`"${deleting?.title || ""}" will be removed. This cannot be undone.`}
        onConfirm={() => { run(removeBanner(deleting.id), "Banner deleted"); setDeleting(null); }}
        onCancel={() => setDeleting(null)}
      />
    </>
  );
}
