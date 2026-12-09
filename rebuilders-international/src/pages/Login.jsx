import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import Button from "../components/Button";
import Photo from "../components/Photo";
import { img } from "../lib/images";
import { Squiggle, Star } from "../components/Doodles";

export default function Login() {
  const [params, setParams] = useSearchParams();
  const mode = params.get("mode") === "signup" ? "signup" : "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const user = mode === "signup" ? await register(form) : await login(form);
      toast.success(mode === "signup" ? "Welcome to Rebuilders!" : "Welcome back!");
      navigate(user.role === "admin" ? "/dashboard" : "/");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-brand-black px-5 pb-16 pt-32">
      <Photo src={img.twoWomenLaptop} alt="" className="absolute inset-0" />
      <div className="absolute inset-0 bg-brand-black/80" />
      <Star className="absolute right-[12%] top-32 hidden md:block" />
      <Squiggle className="absolute bottom-24 left-[10%] hidden md:block" />
      <motion.div initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7 }}
        className="relative mx-auto w-full max-w-md  bg-white p-8 shadow-card">
        <div className="mb-6 flex  bg-brand-mist p-1">
          {[["login", "Log In"], ["signup", "Sign Up"]].map(([m, l]) => (
            <button key={m} type="button" onClick={() => setParams(m === "signup" ? { mode: "signup" } : {})}
              className={`flex-1  py-2.5 font-bold transition ${mode === m ? "bg-brand-purple text-white shadow" : "text-brand-ink/60"}`}>{l}</button>
          ))}
        </div>
        <h1 className="text-2xl font-extrabold">{mode === "signup" ? "Start your rebuild" : "Welcome back"}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <label className="block"><span className="mb-1 block text-sm font-bold">Full name</span><input required className="input" value={form.name} onChange={set("name")} /></label>
          )}
          <label className="block"><span className="mb-1 block text-sm font-bold">Email</span><input required type="email" className="input" value={form.email} onChange={set("email")} /></label>
          <label className="block"><span className="mb-1 block text-sm font-bold">Password</span><input required minLength={mode === "signup" ? 8 : undefined} type="password" className="input" value={form.password} onChange={set("password")} /></label>
          <Button type="submit" className="w-full" disabled={busy}>{busy ? "Please wait..." : mode === "signup" ? "Create Account" : "Log In"}</Button>
        </form>
        <p className="mt-5 text-center text-sm text-brand-ink/60">
          <Link to="/" className="font-bold text-brand-purple">Back to website</Link>
        </p>
      </motion.div>
    </section>
  );
}
