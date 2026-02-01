"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Zap, Handshake, ArrowRight } from "lucide-react";

import PageHero from "@/components/layout/PageHero";
import CtaClean from "@/components/ui/cta";
import type { AboutPage } from "@/lib/types";

/* ---------------------------------------
   Animations
--------------------------------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/* ---------------------------------------
   Props
--------------------------------------- */

type Props = {
  page: AboutPage;
};

export default function AboutClient({ page }: Props) {
  const f = page.pageAboutFields;
  if (!f) return null;

  const valores = [
    { icon: Shield, title: f.value1Title, text: f.value1Text },
    { icon: Zap, title: f.value2Title, text: f.value2Text },
    { icon: Handshake, title: f.value3Title, text: f.value3Text },
  ].filter((v) => v.title && v.text);

  const beneficios = [
    f.aboutBenefit1,
    f.aboutBenefit2,
    f.aboutBenefit3,
    f.aboutBenefit4,
  ].filter(Boolean);

  return (
    <div className="bg-background font-body">
      {/* HERO */}
      <PageHero
        title={f.heroTitle ?? ""}
        subtitle={f.heroSubtitle ?? ""}
        badge={f.heroBadge ?? ""}
        image={f.heroBackground?.node?.sourceUrl}
        showLogo
        logoSize={180}
      />

      {/* INTRO */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="
              font-display text-4xl md:text-5xl mb-8
              [&_strong]:text-emerald-800
              [&_strong]:font-semibold
            "
            dangerouslySetInnerHTML={{ __html: f.introTitle ?? "" }}
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="
              text-lg md:text-xl text-muted-foreground leading-relaxed
              [&_strong]:font-semibold [&_strong]:text-foreground
            "
            dangerouslySetInnerHTML={{ __html: f.introText ?? "" }}
          />
        </div>
      </section>

      {/* LIDERANÇA — SUBIU PRA QUEBRAR O BRANCO */}
      <section className="py-28 md:py-36 bg-emerald-950 text-white relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-950 to-black/40"
        />

        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-block mb-6 text-base font-semibold uppercase tracking-widest text-lime-400">
              {f.leaderBadge}
            </span>

            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-tight mb-4">
              {f.leaderName}
            </h2>

            <p className="text-lime-300 text-lg md:text-xl font-semibold mb-10">
              {f.leaderRole}
            </p>

            <div
              className="
                max-w-xl text-lg md:text-xl leading-relaxed text-white/80
                [&_strong]:font-semibold [&_strong]:text-white
              "
              dangerouslySetInnerHTML={{ __html: f.leaderText ?? "" }}
            />
          </motion.div>

          {f.leaderImage?.node?.sourceUrl && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              <div
                className="
                  w-80 h-80 md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px]
                  rounded-full overflow-hidden bg-emerald-900 shadow-2xl
                "
              >
                <Image
                  src={f.leaderImage.node.sourceUrl}
                  alt={f.leaderImage.node.altText ?? ""}
                  width={480}
                  height={480}
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* VALORES */}
      <section className="py-20 md:py-28 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              O que nos move
            </span>
            <h2 className="font-display text-4xl md:text-5xl mt-4">
              {f.valuesTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {valores.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{
                    y: -6,
                    boxShadow:
                      "0 25px 50px -20px rgba(0,0,0,0.18)",
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="
                    rounded-3xl bg-white p-8 text-center
                    shadow-[0_12px_30px_-18px_rgba(0,0,0,0.14)]
                    will-change-transform
                  "
                >
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="
                      w-16 h-16 rounded-full bg-emerald-100
                      flex items-center justify-center mx-auto mb-6
                    "
                  >
                    <Icon
                      aria-hidden
                      className="w-8 h-8 text-emerald-700"
                    />
                  </motion.div>

                  <h3 className="text-xl font-semibold mb-3">
                    {v.title}
                  </h3>

                  <div
                    className="
                      text-muted-foreground leading-relaxed
                      [&_strong]:font-semibold [&_strong]:text-foreground
                    "
                    dangerouslySetInnerHTML={{ __html: v.text ?? "" }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODELO ESC */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {f.aboutSectionBadge && (
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                {f.aboutSectionBadge}
              </span>
            )}

            <h2 className="font-display text-4xl md:text-5xl mt-4 mb-6">
              {f.aboutSectionTitle}
            </h2>

            <div
              className="
                text-lg text-muted-foreground leading-relaxed mb-8
                [&_strong]:font-semibold [&_strong]:text-foreground
              "
              dangerouslySetInnerHTML={{ __html: f.aboutSectionText ?? "" }}
            />

            {beneficios.length > 0 && (
              <ul className="space-y-4 mb-8">
                {beneficios.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex items-start gap-3 text-base md:text-lg"
                  >
                    <span
                      aria-hidden
                      className="
                        mt-1 w-5 h-5 rounded-full bg-emerald-600
                        flex items-center justify-center shrink-0
                      "
                    >
                      <svg viewBox="0 0 24 24" className="w-3 h-3 text-white">
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {f.aboutSectionButton && f.aboutSectionLink && (
              <Link
                href={f.aboutSectionLink}
                className="inline-flex items-center gap-2 font-semibold text-primary group"
              >
                {f.aboutSectionButton}
                <ArrowRight
                  aria-hidden
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            )}
          </motion.div>

          {f.aboutSectionImage?.node?.sourceUrl && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl"
            >
              <Image
                src={f.aboutSectionImage.node.sourceUrl}
                alt={f.aboutSectionImage.node.altText ?? ""}
                fill
                className="object-cover"
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <CtaClean
        title={f.ctaTitle ?? ""}
        text={f.ctaText ?? ""}
        buttonLabel={f.ctaButtonLabel ?? ""}
        buttonHref={f.ctaLink ?? ""}
      />
    </div>
  );
}

