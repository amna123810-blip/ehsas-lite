import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { categoryMeta } from "@/lib/schemes";
import heritage from "@/assets/punjab-heritage.jpg";
import c1 from "@/assets/culture-1.jpg";
import c2 from "@/assets/culture-2.jpg";
import c3 from "@/assets/culture-3.jpg";
import { GraduationCap, Heart, Factory } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Schemes | Ehsas Lite" },
      { name: "description", content: "Browse Education, Health and Industrial schemes offered by the Government of Punjab." },
    ],
  }),
  component: DashboardPage,
});

const cats = [
  { id: "education", icon: GraduationCap, color: "bg-primary" },
  { id: "health", icon: Heart, color: "bg-emerald-700" },
  { id: "industrial", icon: Factory, color: "bg-amber-700" },
] as const;

function DashboardPage() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heritage})` }}
      >
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative max-w-7xl mx-auto px-4 py-20 text-primary-foreground">
          <p className="uppercase tracking-widest text-sm opacity-90">Welcome, {user.name}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mt-2 max-w-2xl">
            Schemes Dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-lg opacity-95">
            Explore all welfare programs by the Government of Punjab. Check your eligibility instantly and apply through official portals.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10 grid md:grid-cols-3 gap-6">
        {cats.map(({ id, icon: Icon, color }) => {
          const meta = categoryMeta[id];
          return (
            <Link
              key={id}
              to="/schemes/$category"
              params={{ category: id }}
              className="group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition"
            >
              <div className={`w-14 h-14 rounded-lg ${color} text-white flex items-center justify-center shadow`}>
                <Icon size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mt-4 text-primary-dark">{meta.title}</h3>
              <p className="text-sm text-muted-foreground mt-2">{meta.desc}</p>
              <div className="mt-4 text-primary font-medium text-sm group-hover:underline">View schemes →</div>
            </Link>
          );
        })}
      </section>

      {/* Culture */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <h2 className="font-serif text-2xl font-bold text-primary-dark text-center">The Spirit of Pakistan</h2>
        <p className="text-center text-muted-foreground mt-2">Serving every citizen, in every village and city.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {[c1, c2, c3].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-xl shadow-card aspect-[4/3]">
              <img src={src} alt="Culture of Pakistan" loading="lazy" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
