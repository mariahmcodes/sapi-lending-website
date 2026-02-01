"use client";

import Button from "@/components/ui/Button";
import { useEffect, useState } from "react";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import LoanSimulator from "@/components/simulator/LoanSimulator";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Building2,
  Landmark,
  Banknote,
  CreditCard,
} from "lucide-react";
import type { ServicesPage, PageServicesFields } from "@/lib/types";

type Props = {
  page: ServicesPage;
};

export default function ServicesClientPage({ page }: Props) {
  const f: PageServicesFields =
    page.pageServicesFields ?? ({} as PageServicesFields);

  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const heroImage = f.heroBackground?.node?.sourceUrl ?? "";
  const heroTitle = f.heroTitle ?? page.title ?? "";
  const heroSubtitle = f.heroSubtitle ?? "";
  const heroBadge = f.heroBadge ?? "";
  const introText = f.introText ?? "";

  const services = [
    {
      title: f.service1Title,
      image: f.service1Image?.node?.sourceUrl,
      text: f.service1Text,
      benefits: [f.serv1Benefit1, f.serv1Benefit2, f.serv1Benefit3],
      icon: Building2,
    },
    {
      title: f.service2Title,
      image: f.service2Image?.node?.sourceUrl,
      text: f.service2Text,
      benefits: [f.serv2Benefit1, f.serv2Benefit2, f.serv2Benefit3],
      icon: Landmark,
    },
    {
      title: f.service3Title,
      image: f.service3Image?.node?.sourceUrl,
      text: f.service3Text,
      benefits: [f.serv3Benefit1, f.serv3Benefit2, f.serv3Benefit3],
      icon: Banknote,
    },
    {
      title: f.service4Title,
      image: f.service4Image?.node?.sourceUrl,
      text: f.service4Text,
      benefits: [f.serv4Benefit1, f.serv4Benefit2, f.serv4Benefit3],
      icon: CreditCard,
    },
  ].filter((s) => s.title && s.image && s.text);

  const service = services[activeIndex];
  const Icon = service?.icon;

  const prevService = () =>
    setActiveIndex((p) => (p === 0 ? services.length - 1 : p - 1));

  const nextService = () =>
    setActiveIndex((p) => (p === services.length - 1 ? 0 : p + 1));

  return (
    <main id="main-content">
      {/* HERO */}
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        image={heroImage}
        badge={heroBadge}
      />

      {/* INTRO */}
      {introText && (
        <section className="py-24 bg-white" aria-labelledby="services-intro">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <div
              aria-hidden
              className="mx-auto mb-8 h-[3px] w-20 bg-lime-500 rounded-full"
            />
            <div
              id="services-intro"
              className="
                text-lg md:text-xl text-gray-700 leading-relaxed
                [&_strong]:text-emerald-700 [&_strong]:font-semibold
              "
              dangerouslySetInnerHTML={{ __html: introText }}
            />
          </div>
        </section>
      )}

      {/* SERVIÇO ATIVO */}
      {mounted && service && Icon && (
  <section role="region" aria-labelledby="active-service-title">
    {/* ===============================
        SERVICE HERO
    ============================== */}
    <div className="relative min-h-[60vh] md:min-h-[70vh] overflow-hidden">
      <Image
        src={service.image!}
        alt={`Imagem ilustrativa do serviço ${service.title}`}
        fill
        className="object-cover"
        priority
      />

      {/* overlays */}
      <div aria-hidden className="absolute inset-0 bg-black/25" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/60 to-transparent"
      />

      {/* dissolve hero → conteúdo (corrige linha no mobile) */}
      <div
        aria-hidden
        className="
          absolute bottom-0 left-0 right-0 h-24
          bg-gradient-to-b from-transparent to-emerald-950
        "
      />

      {/* navegação */}
      {services.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Serviço anterior"
            onClick={prevService}
            className="
              absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20
              p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-md
              border border-white/20 text-white
              hover:bg-white/20 transition
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500
            "
          >
            <ChevronLeft className="w-6 h-6" aria-hidden />
          </button>

          <button
            type="button"
            aria-label="Próximo serviço"
            onClick={nextService}
            className="
              absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20
              p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-md
              border border-white/20 text-white
              hover:bg-white/20 transition
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-500
            "
          >
            <ChevronRight className="w-6 h-6" aria-hidden />
          </button>
        </>
      )}

      {/* conteúdo hero */}
      <div
        className="
          relative z-10 h-full min-h-[60vh] md:min-h-[70vh]
          flex items-center justify-center text-center px-6
        "
      >
        <div>
          <div
            aria-hidden
            className="
              mx-auto mb-6 w-20 h-20 rounded-2xl
              bg-lime-400/20 border border-lime-400/30
              flex items-center justify-center backdrop-blur
            "
          >
            <Icon
              className="w-10 h-10 text-lime-300"
              strokeWidth={1.75}
              aria-hidden
            />
          </div>

          <h2
            id="active-service-title"
            className="
              text-3xl md:text-5xl lg:text-6xl
              font-semibold text-white
            "
          >
            {service.title}
          </h2>
        </div>
      </div>
    </div>

    {/* ===============================
    SERVICE CONTENT
============================== */}
<div className="relative bg-emerald-950 py-20 md:py-24 overflow-hidden -mt-px">
  <div className="relative z-10 container mx-auto px-6 max-w-5xl">
    <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-14 text-center">
      {service.text}
    </p>

    <div className="grid md:grid-cols-3 gap-6 mb-14">
      {service.benefits.filter(Boolean).map((b, i) => (
        <div
          key={i}
          className="
            flex gap-4 p-6 rounded-xl
            bg-white/10 backdrop-blur-sm
            border border-white/10
          "
        >
          <div
            aria-hidden
            className="
              w-9 h-9 rounded-lg bg-lime-400
              flex items-center justify-center shrink-0
            "
          >
            <Check
              className="w-5 h-5 text-emerald-950"
              strokeWidth={2.5}
              aria-hidden
            />
          </div>

          <p className="text-white text-base md:text-lg font-medium leading-snug">
            {b}
          </p>
        </div>
      ))}
    </div>

    {/* BOTÃO — VISUAL 100% IGUAL AO ORIGINAL */}
    <div className="text-center">
      <Button
        href="/contato"
        className="
          inline-flex items-center gap-3
          px-8 py-4 rounded-xl
          bg-lime-400 !text-emerald-950
          font-semibold
          hover:bg-lime-300 transition
          border-none
          focus-visible:ring-2 focus-visible:ring-lime-500
        "
        aria-label={`Solicitar ${service.title}`}
      >
        Solicitar {service.title}
        <ArrowRight className="w-5 h-5" aria-hidden />
      </Button>
    </div>
  </div>
</div>
  </section>
)}


      {/* SIMULADOR */}
      <section
        className="py-28 bg-gray-50"
        aria-labelledby="loan-simulator-title"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <LoanSimulator />
        </div>
      </section>
    </main>
  );
}
