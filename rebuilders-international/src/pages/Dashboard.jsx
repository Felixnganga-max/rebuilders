import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FileText, Image as ImageIcon, LayoutDashboard, LogOut, Plus, Trash2, Upload } from "lucide-react";
import useAuth from "../hooks/useAuth";
import useContent from "../hooks/useContent";
import { BANNER_RULES, books, consultationTopics, programs } from "../lib/mockData";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "blog", label: "Blog Posts", icon: FileText },
  { id: "banners", label: "Ad Banners", icon: ImageIcon },
];

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => resolve({ src: reader.result, width: img.naturalWidth, height: img.naturalHeight });
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/** Returns an error string, or "" when the file meets every banner rule. */
function validateBanner(file, dims) {
  const R = BANNER_RULES;
  if (!R.types.includes(file.type)) return "Use a PNG, JPG or WebP image.";
  if (file.size > R.maxMB * 1024 * 1024) return `File is too large. Maximum is ${R.maxMB}MB.`;
  if (dims.width < R.width / 2) return `Image is too small. Minimum width is ${R.width / 2}px.`;
  const ratio = dims.width / dims.height;
  if (Math.abs(ratio - R.ratio) / R.ratio > 0.03) {
    return `Wrong shape (${dims.width}x${dims.height}). Banners must be 6:1, for example ${R.width}x${R.height}px.`;
  }
  return "";
}

function Overview() {
  const { posts, banners } = useContent();
  const cards = [
    ["Programs", programs.length],
    ["Consultation topics", consultationTopics.length],
    ["Books", books.length],
    ["Blog posts", posts.length],
    ["Ad banners", banners.length],
  ];
  return (
    <div>
      <h2 className="text-2xl font-extrabold">Overview</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([l, v]) => (
          <div key={l} className="rounded-2xl bg-brand-mist p-6">
            <p className="text-sm text-brand-ink/60">{l}</p>
            <p className="font-display text-4xl font-extrabold text-brand-purple">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 rounded-2xl bg-brand-purple-soft p-5 text-sm text-brand-ink/80">
        Programs, consultations and books are edited in <code>src/lib/mockData.js</code> for now. They will become editable here once the backend is connected.
        Bookings are handled by Calendly.
      </p>
    </div>
  );
}

function BlogManager() {
  const { posts, addPost, removePost } = useContent();
  const [form, setForm] = useState({ title: "", category: "", excerpt: "", body: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    addPost({ ...form, category: form.category || "General" });
    setForm({ title: "", category: "", excerpt: "", body: "" });
    toast.success("Post published");
  };
  return (
    <div>
      <h2 className="text-2xl font-extrabold">Blog Posts</h2>
      <form onSubmit={submit} className="mt-6 space-y-4 rounded-2xl bg-brand-mist p-6">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <input required className="input" placeholder="Title" value={form.title} onChange={set("title")} />
          <input className="input" placeholder="Category" value={form.category} onChange={set("category")} />
        </div>
        <input required className="input" placeholder="Short excerpt" value={form.excerpt} onChange={set("excerpt")} />
        <textarea required rows={5} className="input" placeholder="Write your post..." value={form.body} onChange={set("body")} />
        <button className="btn-primary"><Plus size={18} /> Publish Post</button>
      </form>
      <ul className="mt-8 divide-y divide-brand-purple/10">
        {posts.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <Link to={`/blog/${p.id}`} className="font-bold hover:text-brand-purple">{p.title}</Link>
              <p className="text-sm text-brand-ink/60">{p.category} &middot; {p.date}</p>
            </div>
            <button onClick={() => { removePost(p.id); toast("Post deleted"); }} aria-label={`Delete ${p.title}`} className="rounded-full p-2 text-brand-ink/50 transition hover:bg-brand-pink-soft hover:text-brand-pink"><Trash2 size={18} /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BannerManager() {
  const { banners, addBanner, removeBanner, toggleBanner } = useContent();
  const [title, setTitle] = useState("");
  const [href, setHref] = useState("/");
  const fileRef = useRef(null);
  const R = BANNER_RULES;

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dims = await readImage(file);
      const err = validateBanner(file, dims);
      if (err) { toast.error(err); e.target.value = ""; return; }
      addBanner({ title: title || file.name, href: href || "/", image: dims.src });
      setTitle("");
      toast.success("Banner uploaded and set live");
    } catch {
      toast.error("Could not read that image.");
    }
    e.target.value = "";
  };

  return (
    <div>
      <h2 className="text-2xl font-extrabold">Ad Banners</h2>
      <div className="mt-4 rounded-2xl bg-brand-purple-soft p-5 text-sm text-brand-ink/80">
        <p className="font-bold text-brand-purple">Banner rules (keeps it responsive on laptops and phones)</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Shape: <strong>6:1</strong> (wide). Recommended size <strong>{R.width} x {R.height}px</strong>.</li>
          <li>Minimum width {R.width / 2}px, maximum file size {R.maxMB}MB.</li>
          <li>Formats: PNG, JPG or WebP.</li>
          <li>Keep text and logos in the centre; edges may be trimmed on narrow phones.</li>
        </ul>
      </div>
      <div className="mt-6 grid gap-4 rounded-2xl bg-brand-mist p-6 sm:grid-cols-2">
        <input className="input" placeholder="Banner title (for your reference)" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="input" placeholder="Link when clicked, e.g. /what-we-do#programs" value={href} onChange={(e) => setHref(e.target.value)} />
        <input ref={fileRef} type="file" accept={R.types.join(",")} onChange={onFile} className="hidden" />
        <button type="button" onClick={() => fileRef.current?.click()} className="btn-primary sm:col-span-2"><Upload size={18} /> Upload Banner</button>
      </div>
      <p className="mt-6 text-sm text-brand-ink/60">Only one banner floats at a time. Switch one on to make it live.</p>
      <ul className="mt-3 space-y-4">
        {banners.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-brand-purple/10 p-4">
            <div className="aspect-[6/1] w-48 overflow-hidden rounded-lg bg-brand-gradient">
              {b.image && <img src={b.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{b.title}</p>
              <p className="truncate text-sm text-brand-ink/60">{b.href}</p>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={b.active} onChange={() => toggleBanner(b.id)} className="h-4 w-4 accent-brand-purple" />
              {b.active ? "Live" : "Off"}
            </label>
            <button onClick={() => { removeBanner(b.id); toast("Banner removed"); }} aria-label={`Delete ${b.title}`} className="rounded-full p-2 text-brand-ink/50 transition hover:bg-brand-pink-soft hover:text-brand-pink"><Trash2 size={18} /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState("overview");
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-white pb-20 pt-28">
      <div className="container-x grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-3xl bg-brand-black p-5 text-white lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-pink">Dashboard</p>
          <p className="mt-1 truncate font-bold">{user ? user.name : "Guest (demo)"}</p>
          <nav className="mt-5 flex gap-2 overflow-x-auto lg:flex-col" aria-label="Dashboard">
            {tabs.map(({ id, label, icon: I }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left font-bold transition ${tab === id ? "bg-brand-gradient" : "text-white/70 hover:bg-white/10"}`}>
                <I size={18} />{label}
              </button>
            ))}
            <button onClick={() => { logout(); navigate("/"); }} className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left font-bold text-white/70 hover:bg-white/10">
              <LogOut size={18} />Exit
            </button>
          </nav>
        </aside>
        <div className="min-w-0 rounded-3xl border border-brand-purple/10 p-6 sm:p-8">
          {tab === "overview" && <Overview />}
          {tab === "blog" && <BlogManager />}
          {tab === "banners" && <BannerManager />}
        </div>
      </div>
    </section>
  );
}
