import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title:
    "Sapi Lending | Crédito PJ com Segurança | Empresa Simples de Crédito (ESC)",
  description:
    "Crédito PJ simples, rápido e seguro. A Sapi Lending é uma Empresa Simples de Crédito (ESC) especializada em soluções financeiras para micro e pequenas empresas.",
  openGraph: {
    title:
      "Sapi Lending | Crédito PJ com Segurança | Empresa Simples de Crédito (ESC)",
    description:
      "Soluções de crédito PJ com transparência, agilidade e conformidade legal para pequenos negócios.",
    url: "https://sapilending.com",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "website",
  },
};

export default function Page() {
  return <HomeClient />;
}
