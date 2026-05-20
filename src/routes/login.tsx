
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, FormEvent } from "react";
import { useAuth } from "@/lib/auth";
import heritage from "@/assets/punjab-heritage.jpg";
import logo from "@/assets/logo.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — Ehsas Lite | Government of Punjab" },
      { name: "description", content: "Sign in with your CNIC to access all welfare schemes of the Government of Punjab." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { signIn } = useAuth();
  const nav = useNavigate();
  const [cnic, setCnic] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const r = signIn(cnic, password);
    if (!r.ok) setError(r.error || "Sign in failed");
    else nav({ to: "/dashboard" });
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

      <div className="flex-1 grid md:grid-cols-2">
        <div
          className="hidden md:block bg-cover bg-center relative"
          style={{ backgroundImage: `url(${heritage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/85 to-primary-dark/80 flex flex-col justify-end p-10 text-primary-foreground">
            <h2 className="font-serif text-4xl font-bold leading-tight">
              Welcome to <br /> Ehsas Lite
            </h2>
            <p className="mt-3 max-w-md opacity-95">
              One platform for all schemes offered by the Government of Punjab — education, health, and industrial welfare at your fingertips.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 bg-secondary/40">
          <form onSubmit={onSubmit} className="w-full max-w-md bg-card border border-border rounded-xl p-8 shadow-lg">
            <h1 className="font-serif text-2xl font-bold text-primary-dark">Citizen Sign In</h1>
            <p className="text-sm text-muted-foreground mt-1">Use your CNIC and password to continue.</p>

            <label className="block mt-6 text-sm font-medium">CNIC</label>
            <input
              required
              value={cnic}
              onChange={(e) => setCnic(e.target.value)}
              placeholder="35202-1234567-1"
              className="mt-1 w-full px-3 py-2.5 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />

            <label className="block mt-4 text-sm font-medium">Password (numbers only)</label>
            <input
              required
              type="password"
              inputMode="numeric"
              pattern="[0-9]+"
              value={password}
              onChange={(e) => setPassword(e.target.value.replace(/\D/g, ""))}
              className="mt-1 w-full px-3 py-2.5 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />

            {error && <div className="mt-4 text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2">{error}</div>}

            <button type="submit" className="mt-6 w-full bg-primary text-primary-foreground font-medium py-2.5 rounded-md hover:bg-primary-dark transition shadow">
              Sign In
            </button>

            <p className="mt-4 text-sm text-center text-muted-foreground">
              New citizen?{" "}
              <Link to="/signup" className="text-primary font-medium hover:underline">Register here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}