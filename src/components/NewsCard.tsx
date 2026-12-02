import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NewsItem } from "@/db/schema";

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(date).replaceAll(".", "");
}

export function NewsCard({ article }: { article: NewsItem }) {
  return (
    <article className="news-card" data-category={article.category} data-reveal>
      <Link className="news-image" href={`/novedades/${article.slug}`} aria-label={`Leer: ${article.title}`}>
        <span className="resource-art" aria-hidden="true"><span>IPET 66 · LECTURAS</span><strong>{article.category}</strong></span>
        <span className="news-category">{article.category}</span>
      </Link>
      <div className="news-card-body">
        <div className="news-meta">
          
          <span>{article.readTime} min de lectura</span>
        </div>
        <h3><Link href={`/novedades/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" href={`/novedades/${article.slug}`}>Leer artículo <ArrowUpRight /></Link>
      </div>
    </article>
  );
}
