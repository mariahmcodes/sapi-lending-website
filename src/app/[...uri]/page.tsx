import { notFound } from "next/navigation";
import InstitutionalPageLayout from "@/components/PageLayout/InstitutionalPageLayout";
import { getPageByUri } from "@/lib/api";

type Props = {
  params: Promise<{
    uri?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const resolvedParams = await params;

  const uriArray = resolvedParams.uri;

  // Se for a home ou rota inválida, não processa aqui
  if (!uriArray || uriArray.length === 0) {
    notFound();
  }

  const uri = `/${uriArray.join("/")}`;

  const page = await getPageByUri(uri);

  if (!page) notFound();

  return (
    <InstitutionalPageLayout
      title={page.title}
      content={page.content ?? ""}
    >
      <div
        dangerouslySetInnerHTML={{ __html: page.content ?? "" }}
      />
    </InstitutionalPageLayout>
  );
}
