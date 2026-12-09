import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Image as ImageIcon, LayoutDashboard, LogOut, Menu, Settings, X } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import useContent from "../../hooks/useContent";
import { resourceList, resources } from "./resources";

const groups = [
  { label: null, items: [{ to: "/dashboard", end: true, label: "Overview", icon: LayoutDashboard }] },
  {
    label: "Content",
    items: ["programs", "consultations", "counseling", "books", "posts", "testimonials"].map((k) => ({
      to: `/dashboard/${resources[k].path}`,
      label: resources[k].title,
      icon: resources[k].icon,
    })),
  },
  { label: "Marketing", items: [{ to: "/dashboard/banners", label: "Ad banners", icon: ImageIcon }] },
  { label: "Settings", items: [{ to: "/dashboard/settings", label: "Site settings", icon: Settings }] },
];

const titles = {
  "/dashboard": "Overview",
  "/dashboard/banners": "Ad banners",
  "/dashboard/settings": "Site settings",
  ...Object.fromEntries(resourceList.map((r) => [`/dashboard/${r.path}`, r.title])),
};

function SidebarContent({ onNavigate, onLogout }) {
  return (
    <div className="flex h-full flex-col bg-brand-black text-white">
      <Link to="/dashboard" onClick={onNavigate} className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <span className="grid h-10 w-10 place-items-center bg-brand-purple font-display text-lg font-extrabold">R</span>
        <span className="leading-tight">
          <span className="block font-display font-extrabold">Rebuilders</span>
          <span className="block text-[10px] font-bold uppercase tracking-[0.25em] text-white/50">Admin</span>
        </span>
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Dashboard">
        {groups.map((g, gi) => (
          <div key={gi}>
            {g.label && <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-widest text-white/40">{g.label}</p>}
            <ul className="space-y-1">
              {g.items.map(({ to, label, icon: I, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 text-sm font-bold transition ${isActive ? "bg-brand-purple text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`
                    }
                  >
                    <I size={18} />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <Link to="/" onClick={onNavigate} className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
          <ExternalLink size={18} /> Back to website
        </Link>
        <button type="button" onClick={onLogout} className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );
}

/** Standalone admin shell: its own sidebar and top bar, no public navbar or footer. */
export default function DashboardLayout() {
  const { user, logout, loading } = useAuth();
  const { loadAdmin } = useContent();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (user?.role === "admin") loadAdmin();
  }, [user, loadAdmin]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  const name = user?.name || "Guest";

  if (loading) return <div className="grid min-h-screen place-items-center bg-[#F4F3F8] font-bold text-brand-ink/60">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-[#F4F3F8] lg:pl-64">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <SidebarContent onLogout={handleLogout} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-brand-black/60" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.22 }} className="absolute inset-y-0 left-0 w-72">
              <SidebarContent onNavigate={() => setOpen(false)} onLogout={handleLogout} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Top bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-brand-ink/10 bg-white px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="p-2 hover:bg-brand-ink/5 lg:hidden"><Menu size={22} /></button>
          <span className="font-bold">{titles[pathname] || "Dashboard"}</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="hidden items-center gap-2 text-sm font-bold text-brand-ink/70 transition hover:text-brand-purple sm:flex">
            <ExternalLink size={16} /> View website
          </Link>
          <div className="flex items-center gap-3 border-l border-brand-ink/10 pl-4">
            <span className="grid h-9 w-9 place-items-center bg-brand-purple text-sm font-extrabold text-white">{name.charAt(0).toUpperCase()}</span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-bold">{name}</span>
              <span className="block text-xs text-brand-ink/50">{user ? (user.role === "admin" ? "Administrator" : "Member") : "Demo mode"}</span>
            </span>
            <button type="button" onClick={handleLogout} aria-label="Log out" className="p-2 text-brand-ink/60 transition hover:bg-brand-ink/5 hover:text-brand-ink"><LogOut size={18} /></button>
          </div>
        </div>
      </header>

      <main className="px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
