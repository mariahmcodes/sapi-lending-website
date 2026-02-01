import type { Metadata } from "next";
import { getServicesPage } from "@/lib/api";
import ServicesClientPage from "./ServicesClientPage";

export const metadata: Metadata = {
  title:
    "Serviços de Crédito PJ | Capital de Giro, Financiamento e Antecipação | Sapi Lending ESC",
  description:
    "Conheça as soluções de crédito da Sapi Lending ESC para empresas com CNPJ. Capital de giro, financiamento de projetos e antecipação de recebíveis com segurança e agilidade.",
  keywords: [
    "crédito PJ",
    "empresa simples de crédito",
    "ESC",
    "capital de giro",
    "financiamento empresarial",
    "antecipação de recebíveis",
    "crédito para empresas",
  ],
  openGraph: {
    title:
      "Serviços de Crédito PJ | Sapi Lending ESC",
    description:
      "Soluções de crédito sob medida para micro e pequenas empresas. Atuação como Empresa Simples de Crédito conforme Lei Complementar nº 167/2019.",
    url: "https://sapilending.com/servicos",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviços de Crédito PJ | Sapi Lending ESC",
    description:
      "Crédito empresarial com transparência, agilidade e conformidade legal.",
  },
};

export default async function Page() {
  const page = await getServicesPage();

  if (!page) {
    return <div>Erro: conteúdo de Serviços não encontrado.</div>;
  }

  return <ServicesClientPage page={page} />;
}
