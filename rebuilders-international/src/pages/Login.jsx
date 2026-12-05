import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import Button from "../components/Button";
import { Squiggle, Star } from "../components/Doodles";

// Mock auth screen. Submitting always succeeds until the backend is connected.
export default function Login() {
  const [params, setParams] = useSearchParams();
  const mode = params.get("mode") === "signup" ? "signup" : "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (mode === "signup") await register(form);
    else await login(form);
    toast.success(mode === "signup" ? "Welcome to Rebuilders!" : "Welcome back!");
    navigate("/dashboard");
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-brand-black px-5 pb-16 pt-32">
      <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-brand-purple/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-brand-pink/30 blur-3xl" />
      <Star className="absolute right-[12%] top-32 hidden md:block" />
      <Squiggle className="absolute bottom-24 left-[10%] hidden md:block" />
      <motion.div initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7 }}
        className="relative mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
        <div className="mb-6 flex rounded-xl bg-brand-mist p-1">
          {[["login", "Log In"], ["signup", "Sign Up"]].map(([m, l]) => (
            <button key={m} type="button" onClick={() => setParams(m === "signup" ? { mode: "signup" } : {})}
              className={`flex-1 rounded-lg py-2.5 font-bold transition ${mode === m ? "bg-brand-gradient text-white shadow" : "text-brand-ink/60"}`}>{l}</button>
          ))}
        </div>
        <h1 className="text-2xl font-extrabold">{mode === "signup" ? "Start your rebuild" : "Welcome back"}</h1>
        <p className="mt-1 text-sm text-brand-ink/60">Demo mode: any details will let you in.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && (
            <label className="block"><span className="mb-1 block text-sm font-bold">Full name</span><input className="input" value={form.name} onChange={set("name")} /></label>
          )}
          <label className="block"><span className="mb-1 block text-sm font-bold">Email</span><input type="email" className="input" value={form.email} onChange={set("email")} /></label>
          <label className="block"><span className="mb-1 block text-sm font-bold">Password</span><input type="password" className="input" value={form.password} onChange={set("password")} /></label>
          <Button type="submit" className="w-full">{mode === "signup" ? "Create Account" : "Log In"}</Button>
        </form>
        <p className="mt-5 text-center text-sm text-brand-ink/60">
          Just exploring? <Link to="/dashboard" className="font-bold text-brand-purple">Continue to dashboard</Link>
        </p>
      </motion.div>
    </section>
  );
}
