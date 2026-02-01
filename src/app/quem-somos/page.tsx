import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import AboutClient from "./AboutClient";

import { getAboutPage } from "@/lib/api";
import type { AboutPage } from "@/lib/types";

export const metadata: Metadata = {
  title:
    "Quem Somos | Sapi Lending ESC — Crédito Simples, Legal e Transparente",
  description:
    "A Sapi Lending é uma Empresa Simples de Crédito (ESC), registrada conforme a Lei Complementar nº 167/2019. Especializada em crédito ágil, transparente e seguro para micro e pequenos negócios.",
  keywords: [
    "quem somos sapi lending",
    "empresa simples de crédito",
    "ESC",
    "crédito PJ",
    "crédito empresarial legal",
    "lei complementar 167 2019",
    "crédito para pequenas empresas",
  ],
  openGraph: {
    title: "Quem Somos | Sapi Lending ESC",
    description:
      "Crédito empresarial simples, transparente e em conformidade com a legislação vigente.",
    url: "https://sapilending.com/quem-somos",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Quem Somos | Sapi Lending ESC",
    description:
      "Conheça a Sapi Lending, Empresa Simples de Crédito registrada conforme a lei.",
  },
};

export default async function Page() {
  const page: AboutPage | null = await getAboutPage();

  if (!page) {
    notFound();
  }

  return <AboutClient page={page!} />;
}