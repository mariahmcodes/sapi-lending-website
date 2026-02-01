"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/layout/PageHero";
import PartnershipForm from "@/components/forms/PartnershipForm";
import {
  TrendingUp,
  Headphones,
  Briefcase,
  Eye,
  GraduationCap,
  Calculator,
  Scale,
  Store,
  Monitor,
} from "lucide-react";

interface PartnerClientPageProps {
  page: {
    title: string;
    pagePartnerFields: {
      heroTitle?: string;
      heroSubtitle?: string;
      heroBadge?: string;
      heroBackground?: {
        node?: {
          sourceUrl?: string;
        };
      };

      partnersTitle?: string;
      partnersIntroText?: string;
      partner1?: string;
      partner2?: string;
      partner3?: string;
      partner4?: string;
      partner5?: string;
      partnersBottomText?: string;

      stepsTitle?: string;
      step1Title?: string;
      step1Text?: string;
      step2Title?: string;
      step2Text?: string;
      step3Title?: string;
      step3Text?: string;

      benefitsTitle?: string;
      benefit1Title?: string;
      benefit1Text?: string;
      benefit2Title?: string;
      benefit2Text?: string;
      benefit3Title?: string;
      benefit3Text?: string;
      benefit4Title?: string;
      benefit4Text?: string;
      benefit5Title?: string;
      benefit5Text?: string;

      formTitle?: string;
      formSubtitle?: string;
    };
  } | null;
}

export default function PartnerClientPage({ page }: PartnerClientPageProps) {
  if (!page) return null;
  const f = page.pagePartnerFields;

  const benefitIcons = [
    TrendingUp,
    Headphones,
    Briefcase,
    Eye,
    GraduationCap,
  ];

  const partnerIcons = [
    Calculator,
    TrendingUp,
    Scale,
    Store,
    Monitor,
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <PageHero
        badge={f.heroBadge}
        title={f.heroTitle ?? page.title}
        subtitle={f.heroSubtitle}
        image={f.heroBackground?.node?.sourceUrl}
      />

      {/* QUEM PODE SER PARCEIRO */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true, margin: "-80px" }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
              {f.partnersTitle}
            </h2>
            <p className="text-emerald-700 text-lg max-w-3xl mx-auto">
              {f.partnersIntroText}
            </p>
          </motion.div>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[f.partner1, f.partner2, f.partner3, f.partner4, f.partner5]
              .filter(Boolean)
              .map((item, i) => {
                const Icon = partnerIcons[i];

                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.06 }}
                    viewport={{ once: true }}
                    className="
                      flex items-center gap-4
                      bg-white p-6 rounded-xl
                      border border-emerald-100
                      shadow-sm
                    "
                  >
                    <div className="w-11 h-11 rounded-lg bg-lime-100 flex items-center justify-center shrink-0">
                      {Icon && (
                        <Icon
                          aria-hidden
                          className="w-6 h-6 text-lime-600"
                          strokeWidth={1.75}
                        />
                      )}
                    </div>

                    <span className="text-emerald-800 font-medium leading-snug">
                      {item}
                    </span>
                  </motion.li>
                );
              })}
          </ul>

          {f.partnersBottomText && (
            <p className="text-center text-emerald-600 mt-8 text-lg">
              {f.partnersBottomText}
            </p>
          )}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900">
              {f.stepsTitle}
            </h2>
          </motion.div>

          <div className="relative">
            {/* LINHA DE FUNDO (RESTAURADA) */}
            <div
              className="
                hidden md:block
                absolute top-12 left-1/2 -translate-x-1/2
                w-[72%] h-[4px]
                bg-gradient-to-r from-emerald-300 via-lime-300 to-emerald-300
                rounded-full
              "
              aria-hidden
            />

            <div className="relative z-10 grid md:grid-cols-3 gap-8">
              {[
                { n: "01", t: f.step1Title, d: f.step1Text },
                { n: "02", t: f.step2Title, d: f.step2Text },
                { n: "03", t: f.step3Title, d: f.step3Text },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: "easeOut", delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div
                    aria-hidden
                    className="w-24 h-24 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                  >
                    <span className="text-3xl font-bold text-lime-400">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-900 mb-3">
                    {step.t}
                  </h3>
                  <p className="text-emerald-600">{step.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-24 bg-emerald-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-4xl font-semibold text-white [&_strong]:text-lime-400"
              dangerouslySetInnerHTML={{ __html: f.benefitsTitle ?? "" }}
            />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              [f.benefit1Title, f.benefit1Text],
              [f.benefit2Title, f.benefit2Text],
              [f.benefit3Title, f.benefit3Text],
              [f.benefit4Title, f.benefit4Text],
              [f.benefit5Title, f.benefit5Text],
            ].map(([title, desc], i) => {
              const Icon = benefitIcons[i];
              if (!title || !desc) return null;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="
                    rounded-2xl p-6
                    bg-gradient-to-b from-white/10 to-white/5
                    border border-white/10
                  "
                >
                  <div className="mb-5 w-12 h-12 rounded-xl bg-lime-400/15 flex items-center justify-center">
                    <Icon
                      aria-hidden
                      className="w-6 h-6 text-lime-400"
                      strokeWidth={1.75}
                    />
                  </div>

                  <h3 className="text-xl text-white font-semibold mb-2">
                    {title}
                  </h3>
                  <p className="text-emerald-100/70 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section
        id="formulario"
        className="py-20 bg-gradient-to-b from-emerald-50 to-white"
      >
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-900 mb-4">
              {f.formTitle}
            </h2>
            <p className="text-emerald-700 text-lg">
              {f.formSubtitle}
            </p>
          </motion.div>

          <PartnershipForm />
        </div>
      </section>
    </div>
  );
}
