import { createFileRoute, Link, Navigate, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { categoryMeta, schemesByCategory, type Scheme } from "@/lib/schemes";
import { ExternalLink, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/schemes/$category")({
  head: ({ params }) => {
    const cat = params.category as Scheme["category"];
    const meta = categoryMeta[cat];
    return {
      meta: [
        { title: `${meta?.title ?? "Schemes"} — Ehsas Lite` },
        { name: "description", content: meta?.desc ?? "Government of Punjab welfare schemes." },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  const cat = category as Scheme["category"];
  const meta = categoryMeta[cat];
  if (!meta) throw notFound();
  const list = schemesByCategory(cat);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-sm opacity-90 mb-2">
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <span className="mx-2">/</span>
            <span>Schemes</span>
            <span className="mx-2">/</span>
            <span className="capitalize">{cat}</span>
          </nav>
          <h1 className="font-serif text-3xl md:text-4xl font-bold">{meta.title}</h1>
          <p className="mt-2 opacity-95 max-w-2xl">{meta.desc}</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-5">
        {list.map((s) => (
          <article key={s.id} className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elegant transition">
            <h3 className="font-serif text-lg font-bold text-primary-dark">{s.name}</h3>
            <p className="text-sm text-muted-foreground mt-2">{s.description}</p>
            <div className="mt-4 flex flex-wrap gap-3 items-center">
              <Link
                to="/scheme/$id"
                params={{ id: s.id }}
                className="inline-flex items-center gap-1 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary-dark transition"
              >
                Check Eligibility <ChevronRight size={16} />
              </Link>
              <a
                href={s.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-4 py-2 border border-primary text-primary rounded-md text-sm font-medium hover:bg-secondary transition"
              >
                Official Link <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </section>
    </Layout>
  );
}
