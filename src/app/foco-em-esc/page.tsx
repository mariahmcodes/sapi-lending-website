import type { Metadata } from "next";
import { getEscPage } from "@/lib/api";
import FocoEmEscClient from "./FocoEmEscClient";

export const metadata: Metadata = {
  title:
    "Empresa Simples de Crédito (ESC) | O Modelo Legal de Crédito PJ | Sapi Lending",
  description:
    "Entenda o que é uma Empresa Simples de Crédito (ESC), como funciona o modelo conforme a Lei Complementar nº 167/2019 e como a Sapi Lending atua com total conformidade legal.",
  keywords: [
    "empresa simples de crédito",
    "ESC",
    "lei complementar 167 2019",
    "crédito PJ legal",
    "modelo ESC",
    "crédito empresarial regulamentado",
  ],
  openGraph: {
    title: "Empresa Simples de Crédito (ESC) | Sapi Lending",
    description:
      "Modelo de crédito simples, transparente e regulamentado para micro e pequenas empresas.",
    url: "https://sapilending.com/foco-em-esc",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "O que é ESC? | Sapi Lending",
    description:
      "Conheça o modelo de Empresa Simples de Crédito e sua base legal.",
  },
};

export default async function FocoEmEscPage() {
  const data = await getEscPage();

  if (!data) {
    return <div>Erro ao carregar conteúdo.</div>;
  }

  return <FocoEmEscClient data={data} />;
}
