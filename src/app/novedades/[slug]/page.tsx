import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, eq, ne } from "drizzle-orm";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { news } from "@/db/schema";
import { ensureContentSeeded, articles as seedArticles } from "@/db/seed";
import { Footer } from "@/components/Footer";
import { NewsCard } from "@/components/NewsCard";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let article: { title: string; excerpt: string } | undefined = seedArticles.find(item => item.slug === slug);
  if (process.env.DATABASE_URL) {
    try { const [result] = await db.select({title:news.title, excerpt:news.excerpt}).from(news).where(eq(news.slug,slug)).limit(1); article = result || article; } catch { /* Se usa el contenido local si la base no responde. */ }
  }
  if (!article) return { title: "Artículo no encontrado" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const fallback = seedArticles.map((item,index) => ({...item,id:index+1}));
  let article = fallback.find(item => item.slug === slug);
  let related = fallback.filter(item => item.category === article?.category && item.slug !== slug).slice(0,2);
  if (process.env.DATABASE_URL) {
    try { await ensureContentSeeded(); const [result] = await db.select().from(news).where(eq(news.slug, slug)).limit(1); article = result || article; if (result) related = await db.select().from(news).where(and(eq(news.category, result.category), ne(news.id, result.id))).orderBy(desc(news.publishedAt)).limit(2); }
    catch (error) { console.error("No se pudo cargar el artículo", error); }
  }
  if (!article) notFound();

  return (
    <main id="contenido">
      <article>
        <header className="article-header technical-grid">
          <div className="container-narrow">
            <Link className="eyebrow text-accent-light" href="/novedades"><ArrowLeft size={14} /> Actualidad y recursos</Link>
            <h1 className="display">{article.title}</h1>
            <p>{article.excerpt}</p>
            <div className="news-meta !text-[#9eb0b3] mt-8">
              <span>{article.category}</span><span className="inline-flex items-center gap-1"><Clock size={12} /> {article.readTime} min</span>
            </div>
          </div>
        </header>
        <div className="article-image article-placeholder"><span>IPET 66 / {article.category}</span></div>
        <div className="container-narrow article-layout">
          <aside className="article-aside">
            IPET N.º 66<br />Dr. José Antonio Balseiro<br /><br />Córdoba, Argentina
          </aside>
          <div className="article-body">
            {article.content.split("\n\n").map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            <div className="article-callout">
              <h2>¿Necesitás una respuesta para tu caso?</h2>
              <p>Consultá la disponibilidad de los canales de contacto. Los requisitos administrativos se confirman directamente con la institución.</p>
              <Link className="text-link" href="/?tipo=Ingreso#consultas">Iniciar una consulta <ArrowUpRight /></Link>
            </div>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="news-section section-pad !pt-0">
          <div className="container-site">
            <span className="eyebrow">Seguir leyendo</span>
            <h2 className="text-4xl font-semibold tracking-tight mt-6">Artículos relacionados</h2>
            <div className="news-grid">{related.map((item) => <NewsCard key={item.id} article={item} />)}</div>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
