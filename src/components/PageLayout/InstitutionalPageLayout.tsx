"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import Breadcrumb from "./Breadcrumb";
import TableOfContents from "./TableOfContents";

interface Props {
  title: string;
  content: string;
  children: ReactNode;
}

export default function InstitutionalPageLayout({
  title,
  content,
  children,
}: Props) {
  return (
    <main id="main-content">
      {/* HERO */}
      <section className="bg-neutral-50 border-b border-neutral-200">
        <div className="container mx-auto max-w-6xl px-4 py-8">
          <Breadcrumb items={[{ label: "Institucional" }, { label: title }]} />

          <h1 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold text-emerald-900">
            {title}
          </h1>
        </div>
      </section>

      {/* CONTEÚDO */}
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <div className="flex gap-12">
          {/* TOC */}
          <aside
            className="hidden lg:block w-64 flex-shrink-0"
            aria-label="Índice da página"
          >
            <TableOfContents html={content} />
          </aside>

          {/* ARTIGO */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="
              flex-1 min-w-0
              prose prose-lg max-w-none
              prose-headings:scroll-mt-24
              prose-ul:list-none
              prose-li:relative
              prose-li:pl-6
            "
          >
            {children}
          </motion.article>
        </div>
      </div>

      {/* ESTILO DOS LOSANGOS */}
      <style jsx global>{`
        .prose li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.65em;
          width: 8px;
          height: 8px;
          background-color: #059669; /* emerald-600 */
          transform: rotate(45deg);
        }
      `}</style>
    </main>
  );
}
