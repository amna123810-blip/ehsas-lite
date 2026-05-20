import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, FormEvent } from "react";
import { useAuth } from "@/lib/auth";
import logo from "@/assets/logo.jpg";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Register — Ehsas Lite | Government of Punjab" },
      { name: "description", content: "Register on Ehsas Lite to apply for Punjab government welfare, education and health schemes." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const { signUp } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", cnic: "", fatherName: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!/^\d+$/.test(form.password)) {
      setError("Password must contain numbers only");
      return;
    }
    const r = signUp(form);
    if (!r.ok) setError(r.error || "Failed to register");
    else {
      setSuccess("Registration successful! Redirecting to sign in…");
      setTimeout(() => nav({ to: "/login" }), 1200);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-primary-dark text-primary-foreground text-center text-sm py-1.5">
        ✨ Ease at Your Doorstep — حکومت پنجاب
      </div>
      <div className="bg-primary text-primary-foreground py-3 shadow">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white text-primary flex items-center justify-center font-bold overflow-hidden">
            <img src={logo} alt="Ehsas Lite Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-serif text-lg font-bold">Ehsas Lite</div>
            <div className="text-xs opacity-90">Government of the Punjab</div>
          </div>
        </div>
      </div>
      <div className="gov-stripe" />

      <div className="flex-1 flex items-center justify-center p-6 bg-secondary/40">
        <form onSubmit={onSubmit} className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-lg">
          <h1 className="font-serif text-2xl font-bold text-primary-dark">Citizen Registration</h1>
          <p className="text-sm text-muted-foreground mt-1">Create your account to access Punjab government schemes.</p>

          <Field label="Full Name" value={form.name} onChange={(v) => update("name", v)} placeholder="As per CNIC" />
          <Field label="CNIC" value={form.cnic} onChange={(v) => update("cnic", v)} placeholder="35202-1234567-1" />
          <Field label="Father's Name" value={form.fatherName} onChange={(v) => update("fatherName", v)} />
          <Field
            label="Password (numbers only)"
            value={form.password}
            onChange={(v) => update("password", v.replace(/\D/g, ""))}
            type="password"
            inputMode="numeric"
          />

          {error && <div className="mt-4 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2">{error}</div>}
          {success && <div className="mt-4 text-sm text-success bg-success/10 border border-success/30 rounded-md px-3 py-2">{success}</div>}

          <button type="submit" className="mt-6 w-full bg-primary text-primary-foreground font-medium py-2.5 rounded-md hover:bg-primary-dark transition shadow">
            Register
          </button>

          <p className="mt-4 text-sm text-center text-muted-foreground">
            Already registered?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, inputMode }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string; inputMode?: "numeric";
}) {
  return (
    <div className="mt-4">
      <label className="block text-sm font-medium">{label}</label>
      <input
        required
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-3 py-2.5 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}