export const dynamic = "force-dynamic";

import PageHero from "@/components/layout/PageHero";
import SectionWrapper from "@/components/layout/SectionWrapper";
import CtaClean from "@/components/ui/cta";
import { getPostBySlug } from "@/lib/api";
import { notFound } from "next/navigation";

type PostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  if (!slug) notFound();

  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const heroImage = post.featuredImage?.node?.sourceUrl ?? "";
  const heroTitle = post.title;
  const heroSubtitle = formatDate(post.date);

  return (
    <>
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        image={heroImage}
        variant="centered"
      />

      <SectionWrapper className="py-28 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-3xl mx-auto px-6">
          <article
            className="
              prose prose-lg prose-emerald max-w-none

              prose-headings:font-display
              prose-headings:font-extrabold
              prose-headings:leading-tight
              prose-headings:tracking-tight
              prose-h2:scroll-mt-32
              prose-h2:mt-20
              prose-h3:mt-14

              prose-p:mt-6
              prose-p:leading-relaxed
              prose-p:text-neutral-700

              prose-a:text-emerald-700
              prose-a:font-semibold
              prose-a:no-underline
              hover:prose-a:underline

              prose-ul:list-none
              prose-ul:pl-0
              prose-li:relative
              prose-li:pl-7
              prose-li:mt-4
              prose-li:before:absolute
              prose-li:before:left-0
              prose-li:before:top-[0.7em]
              prose-li:before:h-2
              prose-li:before:w-2
              prose-li:before:rotate-45
              prose-li:before:bg-emerald-700/70

              prose-blockquote:border-l-emerald-700
              prose-blockquote:pl-6
              prose-blockquote:not-italic
              prose-blockquote:text-neutral-800
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </SectionWrapper>

      <CtaClean
        title="Precisa de crédito para sua empresa?"
        text="Fale com a Sapi Lending e descubra a melhor solução para o seu momento."
        buttonLabel="Falar com um especialista"
        buttonHref="/contato"
      />
    </>
  );
}
