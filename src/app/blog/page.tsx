export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import CtaClean from "@/components/ui/cta";
import { Calendar, ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/api";

/**
 * Helper para limpar e limitar excerpt do WordPress
 */
function cleanExcerpt(excerpt: string, maxLength = 140) {
  if (!excerpt) return "";

  const text = excerpt
    .replace(/<[^>]+>/g, "")
    .replace(/\[\&hellip;\]|\[…\]/g, "")
    .trim();

  if (text.length <= maxLength) return text;

  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}

export default async function BlogPage() {
  const heroTitle = "Blog Sapi Lending";
  const heroSubtitle =
    "Conteúdos estratégicos sobre crédito empresarial, finanças e crescimento para pequenas e médias empresas.";

  // imagem única do hero
  const heroImage = "/images/hero-blog.webp";

  const wpPosts = await getAllPosts(6);

  const posts = wpPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: cleanExcerpt(post.excerpt, 140),
    date: new Date(post.date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    image: post.featuredImage?.node?.sourceUrl || null,
  }));

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <PageHero
        badge="Conteúdo"
        title={heroTitle}
        subtitle={heroSubtitle}
        image={heroImage}
        variant="centered"
      />

      {/* LISTAGEM DE POSTS */}
      <section className="py-20" aria-labelledby="blog-list-title">
        <h1 id="blog-list-title" className="sr-only">
          Artigos do Blog
        </h1>

        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Ler artigo: ${post.title}`}
                  className="
                    group block h-full
                    bg-white border border-emerald-100
                    rounded-2xl overflow-hidden
                    shadow-sm hover:shadow-lg
                    transition-all
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-emerald-600
                  "
                >
                  {/* Image (SÓ se existir no WP) */}
                  {post.image && (
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex h-full flex-col p-6">
                    <div className="mb-3 flex items-center gap-2 text-sm text-emerald-600">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <time>{post.date}</time>
                    </div>

                    <h2 className="mb-3 font-serif text-xl font-semibold leading-snug text-emerald-900">
                      {post.title}
                    </h2>

                    <p className="mb-6 flex-grow text-emerald-700">
                      {post.excerpt}
                    </p>

                    <span className="inline-flex items-center gap-2 font-semibold text-emerald-700">
                      Ler artigo
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <CtaClean
        title="Precisa de crédito para sua empresa?"
        text="Fale com a Sapi Lending e descubra a melhor solução para o seu momento."
        buttonLabel="Falar com um especialista"
        buttonHref="/contato"
      />
    </main>
  );
}