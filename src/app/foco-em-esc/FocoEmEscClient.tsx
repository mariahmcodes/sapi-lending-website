"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Landmark,
  CheckCircle,
  XCircle,
  Zap,
  Eye,
  Users,
  Settings,
} from "lucide-react";

import PageHero from "@/components/layout/PageHero";
import CtaClean from "@/components/ui/cta";
import type { FocoEscPage } from "@/lib/types";

/* ---------------------------------------
   Scroll Reveal (acessível / mobile-safe)
--------------------------------------- */
function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const initial =
    direction === "left"
      ? { opacity: 0, x: -48 }
      : direction === "right"
      ? { opacity: 0, x: 48 }
      : { opacity: 0, y: 32 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------
   Page
--------------------------------------- */
type Props = {
  data: FocoEscPage;
};

export default function FocoEmEscClient({ data }: Props) {
  const f = data ?? ({} as FocoEscPage);

  const escItems = [
    f.cardEscItem1,
    f.cardEscItem2,
    f.cardEscItem3,
    f.cardEscItem4,
    f.cardEscItem5,
    f.cardEscItem6,
  ].filter((item): item is string => typeof item === "string");

  const bancoItems = [
    f.cardBancoItem1,
    f.cardBancoItem2,
    f.cardBancoItem3,
    f.cardBancoItem4,
    f.cardBancoItem5,
    f.cardBancoItem6,
  ].filter((item): item is string => typeof item === "string");

  const vantagens = [
    { icon: Zap, title: f.escVant1Titulo, text: f.escVant1Texto },
    { icon: Eye, title: f.escVant2Titulo, text: f.escVant2Texto },
    { icon: Users, title: f.escVant3Titulo, text: f.escVant3Texto },
    { icon: Settings, title: f.escVant4Titulo, text: f.escVant4Texto },
  ].filter((v) => v.title);

  return (
    <div className="bg-background font-body">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50
                   bg-white text-black px-4 py-2 rounded-lg shadow"
      >
        Pular para o conteúdo
      </a>

      <PageHero
        title={f.heroTitle ?? f.escCompTitulo ?? ""}
        subtitle={f.heroSubtitle ?? ""}
        badge={f.heroBadge ?? ""}
        image={f.heroBackground?.node?.sourceUrl || ""}
        variant="centered"
      />

      <main id="main-content">
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-3xl mx-auto px-6">
            <ScrollReveal>
              <div className="relative pl-8 md:pl-12">
                <div
                  aria-hidden
                  className="absolute left-0 top-0 bottom-0 w-[6px] rounded-full
                             bg-gradient-to-b from-lime-400 via-emerald-400 to-lime-500"
                />

                <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4">
                  Quem Somos
                </span>

                <div
                  className="text-xl md:text-2xl text-foreground/80 leading-relaxed space-y-4"
                  dangerouslySetInnerHTML={{ __html: f.escIntroText ?? "" }}
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-emerald-950">
          <div className="max-w-6xl mx-auto px-6">
            <ScrollReveal className="text-center mb-16">
              <span className="text-sm font-semibold uppercase tracking-widest text-lime-400">
                Comparativo
              </span>

              <h2 className="font-display text-4xl md:text-5xl mt-4 text-white">
                {f.escCompTitulo}
              </h2>

              <div
                aria-hidden
                className="w-28 h-[5px] mx-auto mt-6 rounded-full bg-lime-400"
              />
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              <ScrollReveal direction="left">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="rounded-3xl bg-emerald-700 p-8 md:p-10 shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-black/15 rounded-2xl">
                      <Building2
                        aria-hidden
                        className="w-10 h-10 text-lime-400"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl text-white">
                        {f.cardEscTitulo}
                      </h3>
                      <span className="text-sm text-white/80">
                        {f.cardEscSubtitulo}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-5">
                    {escItems.map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <CheckCircle
                          aria-hidden
                          className="w-6 h-6 flex-shrink-0 text-lime-300 mt-1"
                        />
                        <div
                          className="text-lg text-white leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item }}
                        />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>

              <ScrollReveal direction="right">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="rounded-3xl bg-zinc-100 md:bg-zinc-50 p-8 md:p-10 shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-zinc-200 rounded-2xl">
                      <Landmark
                        aria-hidden
                        className="w-10 h-10 text-zinc-700"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl text-zinc-900">
                        {f.cardBancoTitulo}
                      </h3>
                      <span className="text-sm text-zinc-600">
                        {f.cardBancoSubtitulo}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-5">
                    {bancoItems.map((item, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <XCircle
                          aria-hidden
                          className="w-6 h-6 flex-shrink-0 text-red-500 mt-1"
                        />
                        <div
                          className="text-lg text-zinc-800 leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: item }}
                        />
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <CtaClean
          title={f.ctaTitle ?? ""}
          text={f.ctaText ?? ""}
          buttonLabel={f.ctaButtonLabel ?? ""}
          buttonHref={f.ctaLink ?? "/contato"}
        />
      </main>
    </div>
  );
}
