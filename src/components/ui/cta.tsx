"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
};

export default function CtaClean({
  title,
  text,
  buttonLabel,
  buttonHref,
}: Props) {
  return (
    <section
      className="py-20 md:py-28 bg-emerald-100 text-emerald-950 relative overflow-hidden"
      aria-labelledby="cta-title"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-transparent to-emerald-200/40" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative container mx-auto px-6 text-center"
      >
        <span className="inline-block text-sm font-medium uppercase tracking-widest text-emerald-600 mb-4">
          Próximo Passo
        </span>

        <h2
          id="cta-title"
          className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl mb-5 max-w-3xl mx-auto leading-tight"
        >
          {title}
        </h2>

        <p className="text-lg md:text-xl text-emerald-700/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          {text}
        </p>

        <Link
          href={buttonHref}
          aria-label={buttonLabel}
          className="
            inline-flex items-center gap-2
            px-8 py-5 rounded-lg
            bg-emerald-800 hover:bg-emerald-700
            text-white font-semibold text-base
            shadow-md hover:shadow-lg
            transition-all duration-300
            group
          "
        >
          {buttonLabel}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-emerald-600/70"
        >
          <span className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
              aria-hidden
            />
            100% Digital
          </span>
          <span className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
              aria-hidden
            />
            Aprovação Rápida
          </span>
          <span className="flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
              aria-hidden
            />
            Sem Burocracia
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
