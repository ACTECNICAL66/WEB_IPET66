import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, eq, ilike, or } from "drizzle-orm";
import { ArrowLeft, Search } from "lucide-react";
import { db } from "@/db";
import { news } from "@/db/schema";
import { ensureContentSeeded, articles as seedArticles } from "@/db/seed";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Actualidad y recursos",
  description: "Guías, cultura técnica y recursos del IPET 66 Dr. José Antonio Balseiro.",
};

const categories = ["Todas", "Ingreso", "Propuesta", "Taller", "Historia", "Orientación"];

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ q?: string; categoria?: string }> }) {
  const params = await searchParams;
  const q = (params.q || "").trim().slice(0, 80);
  const selected = categories.includes(params.categoria || "") ? params.categoria! : "Todas";
  const filters = [];
  if (selected !== "Todas") filters.push(eq(news.category, selected));
  if (q) filters.push(or(ilike(news.title, `%${q}%`), ilike(news.excerpt, `%${q}%`), ilike(news.content, `%${q}%`))!);
  let articles = seedArticles.map((item, index) => ({...item, id:index+1})).filter(item => (selected === "Todas" || item.category === selected) && (!q || `${item.title} ${item.excerpt} ${item.content}`.toLowerCase().includes(q.toLowerCase())));
  if (process.env.DATABASE_URL) {
    try { await ensureContentSeeded(); articles = await db.select().from(news).where(filters.length ? and(...filters) : undefined).orderBy(desc(news.publishedAt)); }
    catch (error) { console.error("No se pudieron cargar los recursos de la base de datos", error); }
  }

  const categoryHref = (category: string) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (category !== "Todas") query.set("categoria", category);
    const value = query.toString();
    return `/novedades${value ? `?${value}` : ""}`;
  };

  return (
    <main id="contenido">
      <section className="page-hero technical-grid">
        <div className="container-site">
          <Link className="eyebrow text-accent-light" href="/"><ArrowLeft size={14} /> Volver al inicio</Link>
          <h1 className="display">Ideas, guías y<br />cultura técnica.</h1>
          <p>Una biblioteca para conocer la electrónica, organizar el ingreso y acercarse a la historia de la ciencia pública argentina.</p>
        </div>
      </section>
      <section className="news-index">
        <div className="container-site">
          <div className="news-filters">
            <nav className="category-filters" aria-label="Filtrar por categoría">
              {categories.map((category) => <Link key={category} className={selected === category ? "is-active" : ""} href={categoryHref(category)}>{category}</Link>)}
            </nav>
            <form className="news-search" action="/novedades" role="search">
              {selected !== "Todas" && <input type="hidden" name="categoria" value={selected} />}
              <input type="search" name="q" defaultValue={q} maxLength={80} placeholder="Buscar en los artículos…" aria-label="Buscar artículos" />
              <button type="submit" aria-label="Buscar"><Search size={18} /></button>
            </form>
          </div>
          <p className="mono text-[10px] uppercase tracking-wider text-[#607276] mb-8">{articles.length} {articles.length === 1 ? "resultado" : "resultados"}{q ? ` para “${q}”` : ""}</p>
          {articles.length > 0 ? (
            <Reveal><div className="news-grid !mt-0">{articles.map((article) => <NewsCard key={article.id} article={article} />)}</div></Reveal>
          ) : (
            <div className="news-empty">
              <h2 className="text-3xl font-semibold tracking-tight">No encontramos coincidencias.</h2>
              <p className="section-copy mt-4">Probá con otra palabra o explorá todas las categorías.</p>
              <Link className="button-dark mt-7" href="/novedades">Limpiar búsqueda</Link>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
