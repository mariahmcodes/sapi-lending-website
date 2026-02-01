import type { Metadata } from "next";
import PartnerClientPage from "./PartnerClientPage";
import { getPartnerPage } from "@/lib/api";
import type { PartnerPage } from "@/lib/types";

export const metadata: Metadata = {
  title:
    "Programa de Parceria Sapi Lending | Indique Clientes e Ganhe Comissões",
  description:
    "Faça parte do Programa de Parceria da Sapi Lending ESC. Indique empresas, gere negócios e receba comissões com transparência e segurança jurídica.",
  keywords: [
    "programa de parceria",
    "parceria financeira",
    "indicação de crédito",
    "comissão por indicação",
    "crédito PJ",
    "empresa simples de crédito",
    "ESC",
  ],
  openGraph: {
    title: "Programa de Parceria | Sapi Lending ESC",
    description:
      "Parceria estratégica para contadores, consultores e empresas que indicam crédito PJ com respaldo legal.",
    url: "https://sapilending.com/programa-de-parceria",
    siteName: "Sapi Lending",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Programa de Parceria | Sapi Lending ESC",
    description:
      "Indique empresas, gere valor e ganhe comissões com a Sapi Lending.",
  },
};

export default async function PartnerPage() {
  const page: PartnerPage | null = await getPartnerPage();

  if (!page || !page.pagePartnerFields) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">
          Conteúdo indisponível no momento.
        </p>
      </div>
    );
  }

  const f = page.pagePartnerFields;

  return (
    <PartnerClientPage
      page={{
        ...page,
        pagePartnerFields: {
          ...f,
          heroBackground: f.heroBackground?.node
            ? {
                node: {
                  sourceUrl: f.heroBackground.node.sourceUrl,
                },
              }
            : undefined,
        },
      }}
    />
  );
}
