import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LayoutGrid, Menu, User, X } from "lucide-react";
import { services } from "../lib/mockData";
import { site } from "../lib/siteConfig";
import useAuth from "../hooks/useAuth";
import useSettings from "../hooks/useSettings";
import useCalendly from "../hooks/useCalendly";
import Button from "./Button";
import Icon from "./Icon";
import { assets } from "../assets/assets";

const links = [
  { to: "/books", label: "Books" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "Who We Are" },
  { to: "/contact", label: "Contact" },
];

function useOutsideClose(ref, close) {
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && close();
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [ref, close]);
}

function Dropdown({ trigger, children, align = "left" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOutsideClose(ref, () => setOpen(false));
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);
  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setOpen(true)}
      onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5"
      >
        {trigger(open)}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className={`absolute top-full z-50 pt-3 ${align === "right" ? "right-0" : "left-0"}`}
          >
            <div className="w-64 overflow-hidden  border border-brand-purple/10 bg-white p-2 shadow-card">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ServiceItems() {
  return services.map((s) => (
    <Link
      key={s.id}
      to={s.path}
      className="flex items-center gap-3  px-3 py-3 font-medium transition hover:bg-brand-purple-soft hover:text-brand-purple"
    >
      <span className="grid h-9 w-9 place-items-center bg-brand-purple-soft text-brand-purple">
        <Icon name={s.icon} size={18} />
      </span>
      {s.title}
    </Link>
  ));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { open } = useCalendly();
  const { calendly } = useSettings();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMobileOpen(false), [pathname]);

  const book = () => {
    setMobileOpen(false);
    open(calendly.general);
  };

  const linkCls = ({ isActive }) =>
    `font-bold transition-colors hover:text-brand-purple ${isActive ? "text-brand-purple" : "text-brand-ink"}`;

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 py-2 shadow-card backdrop-blur-md" : "bg-white py-4"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        {/* Logo = Home */}
        <Link to="/" aria-label={`${site.name} home`} className="flex items-center">
          <img
            src={assets.logo}
            alt={`${site.name} logo`}
            className={`w-auto object-contain transition-all duration-300 ${scrolled ? "h-10" : "h-12"}`}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          <Dropdown
            trigger={(open) => (
              <span className="flex items-center gap-1.5 font-bold hover:text-brand-purple">
                What We Do
                <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
              </span>
            )}
          >
            <ServiceItems />
          </Dropdown>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Right side: quick service dropdown, login icon, CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Dropdown
            align="right"
            trigger={(open) => (
              <span className="flex items-center gap-2  border border-brand-purple/20 px-4 py-2.5 text-sm font-bold">
                <LayoutGrid size={16} className="text-brand-purple" />
                Programs
                <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
              </span>
            )}
          >
            <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-widest text-brand-purple">Explore</p>
            <ServiceItems />
          </Dropdown>
          <Link
            to={isAuthenticated ? "/dashboard" : "/login"}
            aria-label={isAuthenticated ? "Open dashboard" : "Log in"}
            className="grid h-11 w-11 place-items-center border border-brand-purple/20 text-brand-ink transition hover:bg-brand-purple hover:text-white"
          >
            <User size={20} />
          </Link>
          <Button onClick={book}>Book Your Session</Button>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to={isAuthenticated ? "/dashboard" : "/login"}
            aria-label={isAuthenticated ? "Open dashboard" : "Log in"}
            className="grid h-10 w-10 place-items-center border border-brand-purple/20"
          >
            <User size={18} />
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center bg-brand-black text-white"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x flex max-h-[80vh] flex-col gap-1 overflow-y-auto py-4">
              <p className="px-2 text-xs font-bold uppercase tracking-widest text-brand-purple">What We Do</p>
              {services.map((s) => (
                <button key={s.id} onClick={() => navigate(s.path)} className=" px-3 py-3 text-left font-medium hover:bg-brand-purple-soft">
                  {s.title}
                </button>
              ))}
              <div className="my-2 h-px bg-brand-purple/10" />
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} className={({ isActive }) => ` px-3 py-3 font-bold ${isActive ? "bg-brand-purple-soft text-brand-purple" : ""}`}>
                  {l.label}
                </NavLink>
              ))}
              <Button onClick={book} className="mt-3 w-full">Book Your Session</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}