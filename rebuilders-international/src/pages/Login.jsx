import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import Button from "../components/Button";
import Photo from "../components/Photo";
import { img } from "../lib/images";
import { Squiggle, Star } from "../components/Doodles";

const EyeIcon = ({ off }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {off && <path d="M3 3l18 18" />}
  </svg>
);

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = await login(form);
      toast.success("Welcome back!");
      navigate(user.role === "admin" ? "/dashboard" : "/");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-brand-black px-4 pb-16 pt-32">
      <Photo src={img.twoWomenLaptop} alt="" className="absolute inset-0" />
      <div className="absolute inset-0 bg-brand-black/80" />
      <Star className="absolute right-[12%] top-32 hidden md:block" />
      <Squiggle className="absolute bottom-24 left-[10%] hidden md:block" />
      <motion.div initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7 }}
        className="relative mx-auto w-full max-w-md bg-white p-6 shadow-card sm:p-8">
        <h1 className="text-2xl font-extrabold">Welcome back</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-bold">Email</span>
            <input required type="email" autoComplete="email" className="input" value={form.email} onChange={set("email")} />
          </label>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-bold">Password</label>
            <div className="relative">
              <input id="password" required type={show ? "text" : "password"} autoComplete="current-password" className="input w-full" style={{ paddingRight: "3rem" }} value={form.password} onChange={set("password")} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center text-brand-ink/60 hover:text-brand-purple">
                <EyeIcon off={!show} />
              </button>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait..." : "Log In"}</Button>
        </form>
        <p className="mt-5 text-center text-sm text-brand-ink/60">
          <Link to="/" className="font-bold text-brand-purple">Back to website</Link>
        </p>
      </motion.div>
    </section>
  );
}