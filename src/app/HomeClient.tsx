"use client";

import React, { useState } from "react";
import SectionWrapper from "@/components/layout/SectionWrapper";
import Button from "@/components/ui/Button";
import {
  Briefcase,
  BarChart,
  Users,
  Zap,
  CheckCircleIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const heroData = {
  title: "Soluções Financeiras Inteligentes",
  subtitle:
    "Sua parceira em crédito especializada em oferecer as melhores soluções financeiras com agilidade e segurança.",
};

const advantages = [
  {
    title: "Para o seu Negócio",
    description: "Crédito para capital de giro, expansão e investimentos.",
    icon: Briefcase,
  },
  {
    title: "Crescimento Acelerado",
    description: "Antecipe recebíveis e otimize seu fluxo de caixa.",
    icon: BarChart,
  },
  {
    title: "Atendimento Humano",
    description: "Especialistas que entendem a sua realidade.",
    icon: Users,
  },
  {
    title: "Liberação Rápida",
    description: "Processo 100% digital com aprovação em até 24h.",
    icon: Zap,
  },
];

const servicePreviews = [
  {
    slug: "emprestimo-empresarial",
    title: "Empréstimo Empresarial",
    description:
      "A solução ideal para empresas que precisam de recursos para expandir operações ou investir em novos equipamentos.",
    bullets: [
      "Liberação rápida do recurso",
      "Prazos e condições de pagamento flexíveis",
      "Menos burocracia que os bancos tradicionais",
    ],
    image: "/images/emprestimo-empresarial.webp",
  },
  {
    slug: "financiamento-de-projetos",
    title: "Financiamento de Projetos",
    description:
      "Financiamos projetos de médio e longo prazo, entendendo o potencial do seu negócio para crescer de forma sustentável.",
    bullets: [
      "Expansão de infraestrutura",
      "Aquisição de maquinário pesado",
      "Projetos de inovação e tecnologia",
    ],
    image: "/images/financiamento-de-projetos.webp",
  },
  {
    slug: "capital-de-giro",
    title: "Crédito Sob Medida (Capital de Giro)",
    description:
      "Mantenha sua operação sempre em movimento com recursos rápidos e personalizados de capital de giro.",
    bullets: [
      "Liberação ágil após análise",
      "Condições justas e personalizadas",
      "Relacionamento direto e transparente",
    ],
    image: "/images/capital-de-giro.webp",
  },
  {
    slug: "antecipacao-de-recebiveis",
    title: "Antecipação de Recebíveis",
    description:
      "Transforme suas vendas a prazo em capital imediato, otimizando seu fluxo de caixa e negociação com fornecedores.",
    bullets: [
      "Receba rapidamente sem gerar dívidas",
      "Melhore seu poder de negociação",
      "Processo 100% digital e seguro",
    ],
    image: "/images/antecipacao-de-recebiveis.webp",
  },
];

export default function HomePage() {
  const [activeService, setActiveService] = useState(0);
  const active = servicePreviews[activeService];

  const handleNext = () =>
    setActiveService((prev) => (prev + 1) % servicePreviews.length);

  const handlePrev = () =>
    setActiveService(
      (prev) => (prev - 1 + servicePreviews.length) % servicePreviews.length
    );

  return (
    <main className="font-serif bg-white">
      {/* ===== HERO ===== */}
<SectionWrapper className="relative overflow-hidden">
  <Image
    src="/images/hero-background.webp"
    alt="Equipe de consultores financeiros da Sapi Lending"
    fill
    priority
    className="object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  <div className="relative z-10">
    <div
      className="
        mx-auto
        max-w-6xl
        px-5 sm:px-6
        pt-28 pb-20
        md:pt-36 md:pb-28
        lg:pt-44 lg:pb-32
        text-center
      "
    >
     {/* BADGE / DESTAQUE */}
<div className="mb-5">
  <span
    className="
      inline-flex items-center
      px-4 py-1.5
      rounded-full
      bg-white/10 backdrop-blur-sm
      border border-white/20
    "
  >
    <span className="text-sm sm:text-base font-semibold text-emerald-100">
      Crédito Inteligente para Empresas
    </span>
  </span>
</div>



      {/* TÍTULO */}
      <h1
        className="
          text-3xl
          sm:text-4xl
          md:text-5xl
          lg:text-6xl
          font-extrabold
          text-white
          leading-tight
          max-w-4xl
          mx-auto
        "
      >
        Soluções Financeiras Inteligentes
      </h1>

      {/* SUBTÍTULO */}
      <p
        className="
          mt-6
          text-base
          sm:text-lg
          md:text-xl
          text-gray-200
          leading-relaxed
          max-w-2xl
          mx-auto
        "
      >
        Sua parceira em crédito especializada em oferecer as melhores soluções
        financeiras com agilidade e segurança.
      </p>

      {/* CTA */}
      <div className="mt-10 flex justify-center">
        <Button href="/contato" size="lg">
          Solicitar Crédito
        </Button>
      </div>
    </div>
  </div>
</SectionWrapper>

      {/* ===== ADVANTAGES ===== */}
      <SectionWrapper className="bg-white py-20 md:py-24">
        <h2 className="sr-only">Vantagens da Sapi Lending</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {advantages.map((adv, index) => {
            const Icon = adv.icon;
            return (
              <motion.article
                key={adv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 shadow hover:shadow-lg transition-shadow"
              >
                <Icon
                  aria-hidden
                  className="w-12 h-12 text-emerald-800 mb-4"
                />
                <h3 className="text-xl font-bold text-neutral-800 mb-2">
                  {adv.title}
                </h3>
                <p className="text-neutral-600">{adv.description}</p>
              </motion.article>
            );
          })}
        </div>
      </SectionWrapper>

      {/* ===== QUEM SOMOS ===== */}
      <SectionWrapper className="bg-gray-200 py-20 md:py-28">
        <h2 className="sr-only">Quem somos</h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.article
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="font-semibold text-emerald-800 uppercase">
              Sobre a Sapi Lending
            </span>

            <h3 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6">
              A Força do Crédito Simples a Serviço do Empreendedor.
            </h3>

            <p className="text-lg text-gray-700 mb-8">
              A Sapi Lending é uma Empresa Simples de Crédito (ESC) dedicada a
              impulsionar micro e pequenas empresas.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Crédito Descomplicado e Ágil",
                "Atendimento Humano e Personalizado",
                "Segurança e Conformidade Legal",
              ].map((text) => (
                <li key={text} className="flex gap-3 text-lg">
                  <CheckCircleIcon
                    aria-hidden
                    className="w-7 h-7 text-emerald-800 mt-1"
                  />
                  {text}
                </li>
              ))}
            </ul>

            <Button href="/quem-somos">Saiba Mais Sobre Nós</Button>
          </motion.article>

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative h-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg"
          >
            <Image
              src="/images/quemsomos-home.webp"
              alt="Ambiente de escritório da Sapi Lending"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </SectionWrapper>

      {/* ===== NOSSAS SOLUÇÕES ===== */}
      <SectionWrapper className="py-20 md:py-28 bg-white">
        <h2 className="sr-only">Soluções financeiras</h2>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-semibold text-emerald-800 uppercase">
            Nossas Soluções
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold mt-2">
            Crédito Sob Medida para Cada Objetivo
          </h3>
        </div>

        <div className="relative flex flex-col md:flex-row items-center gap-10">
          <div className="relative w-full md:w-2/3 h-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.15 } }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={`Serviço de ${active.title}`}
                  fill
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <article className="flex flex-col max-w-md">
            <h4 className="text-2xl md:text-3xl font-extrabold text-emerald-800 mb-4">
              {active.title}
            </h4>

            <p className="text-lg text-neutral-700 mb-4">
              {active.description}
            </p>

            <ul className="list-disc list-inside space-y-2 mb-6">
              {active.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="flex gap-4">
              <Button
                size="sm"
                onClick={handlePrev}
                aria-label="Serviço anterior"
              >
                ←
              </Button>
              <Button
                size="sm"
                onClick={handleNext}
                aria-label="Próximo serviço"
              >
                →
              </Button>
            </div>

            <Link
              href="/servicos"
              className="mt-4 text-emerald-800 font-semibold hover:underline"
            >
              Ver todos os serviços →
            </Link>
          </article>
        </div>
      </SectionWrapper>
    </main>
  );
}
