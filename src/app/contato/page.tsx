import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import SectionWrapper from "@/components/layout/SectionWrapper";
import CreditRequestForm from "@/components/forms/CreditRequestForm";
import { Mail, MessageCircle, Instagram } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Contato | Solicite Crédito PJ com a Sapi Lending ESC",
  description:
    "Solicite crédito empresarial com a Sapi Lending ESC. Atendimento humano, análise rápida e total conformidade legal. Crédito para empresas com CNPJ.",
  keywords: [
    "contato sapi lending",
    "solicitar crédito PJ",
    "crédito empresarial",
    "empresa simples de crédito",
    "ESC",
    "crédito para empresas em Fortaleza",
  ],
  openGraph: {
    title: "Contato | Sapi Lending ESC",
    description:
      "Solicite seu crédito PJ com segurança, transparência e respaldo legal.",
    url: "https://sapilending.com/contato",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contato | Sapi Lending ESC",
    description:
      "Inicie sua solicitação de crédito empresarial com a Sapi Lending.",
  },
};

export default async function ContactPage() {
  return (
    <>
      {/* HERO */}
      <PageHero
        title="Solicite Seu Crédito PJ"
        subtitle="Preencha o formulário abaixo para iniciarmos a análise do seu perfil. Nossa equipe retornará em até 24 horas úteis."
        image="/images/hero-office.webp"
        variant="centered"
        badge="CONTATO"
      />

      {/* FORMULÁRIO + CONTATO */}

      <SectionWrapper className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* FORM */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Formulário de Pré-Análise
            </h2>
            <p className="text-gray-600 mb-8">
              Preencha os dados da sua empresa para iniciar a análise de crédito.
            </p>
            <CreditRequestForm />
          </div>

          {/* CONTATO */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold text-primary mb-8">
              Fale com a Sapi Lending
            </h2>

            {/* Canais Digitais */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Canais Digitais
              </h3>

              <ul className="flex gap-4" role="list">
                <li>
                  <Link
                    href="https://wa.me/5585991051074"
                    target="_blank"
                    aria-label="Falar com a Sapi Lending no WhatsApp"
                    className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full
                               hover:bg-secondary hover:scale-105 transition-all
                               focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <MessageCircle className="w-6 h-6 text-primary" aria-hidden="true" />
                  </Link>
                </li>

                <li>
                  <Link
                    href="mailto:client@sapilending.com"
                    aria-label="Enviar e-mail para a Sapi Lending"
                    className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full
                               hover:bg-secondary hover:scale-105 transition-all
                               focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <Mail className="w-6 h-6 text-primary" aria-hidden="true" />
                  </Link>
                </li>

                <li>
                  <Link
                    href="https://instagram.com/sapiempresa"
                    target="_blank"
                    aria-label="Visitar o Instagram da Sapi Lending"
                    className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full
                               hover:bg-secondary hover:scale-105 transition-all
                               focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <Instagram className="w-6 h-6 text-primary" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Endereço */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Nossa Sede Oficial
              </h3>

              <p className="text-gray-600 mb-4">
                Atendimento presencial com agendamento:
                <br />
                Rua Monsenhor Bruno, 1153, Bairro Aldeota, Sala 1423,
                Fortaleza – CE, CEP 60.115-191.
              </p>

              <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.341804562945!2d-38.5088076!3d-3.7388922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c749969695679f%3A0x6b1076b4a3a30a13!2sRua%20Monsenhor%20Bruno%2C%201153%20-%20Aldeota%2C%20Fortaleza%20-%20CE%2C%2060115-191!5e0!3m2!1spt-BR!2sbr!4v1698284400000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Mapa da sede da Sapi Lending em Fortaleza"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
