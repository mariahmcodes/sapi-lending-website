// src/lib/api.ts
import {
  MenuItem,
  Page,
  Post,
  RawMenuItem,
  FocoEscPage,
  ServicesPage,
  AboutPage,
  PartnerPage
} from "./types";

console.log("WP_API_URL:", process.env.WP_API_URL);

const API_URL = process.env.WP_API_URL;

// ===================================================
// FUNÇÃO PARA CORRIGIR URLS DE IMAGENS (SOLUÇÃO)
// ===================================================
function fixWordPressUrls(data: any): any {
  if (!data) return data;

  try {
    // Converte o objeto para string, substitui o domínio problemático pelo que funciona
    const stringified = JSON.stringify(data);
    const fixedString = stringified.replace(
      /https:\/\/sapilending\.com\/wp-content\/uploads/g,
      "https://darkslategrey-eagle-485307.hostingersite.com/wp-content/uploads"
    );
    return JSON.parse(fixedString);
  } catch (error) {
    console.error("Erro ao processar fixWordPressUrls:", error);
    return data;
  }
}

// ===================================================
// Função genérica para requisições GraphQL (CORRIGIDA)
// ===================================================
async function fetchAPI(
  query: string,
  { variables }: { variables?: Record<string, any> } = {}
) {
  if (!API_URL) throw new Error("WP_API_URL não definida.");

  if (!query || query.trim() === "") {
    throw new Error("Query GraphQL vazia.");
  }

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 10 }
  });

  const json = await res.json();

  if (json.errors && json.errors.length > 0) {
    console.error("GraphQL ERROR:", json.errors);
    throw new Error(json.errors[0]?.message || "Erro na requisição GraphQL.");
  }

  if (!json.data) {
    throw new Error("Nenhum dado retornado da API.");
  }

  // APLICA A CORREÇÃO NAS URLS ANTES DE RETORNAR
  return fixWordPressUrls(json.data);
}

// ===================================================
// MENU HEADER
// ===================================================
export async function getHeaderMenu(name: string) {
  const data = await fetchAPI(
    `
    query GetHeaderMenu($id: ID!) {
      menu(id: $id, idType: NAME) {
        menuItems(first: 200) {
          nodes {
            id
            label
            path
            parentId
            childItems(first: 200) {
              nodes {
                id
                label
                path
                parentId
              }
            }
          }
        }
      }
    }
    `,
    { variables: { id: name } }
  );

  return {
    menu: {
      menuItems: {
        nodes: data.menu?.menuItems?.nodes ?? []
      }
    }
  };
}

// ===================================================
// HOME PAGE
// ===================================================
export async function getHomePage(): Promise<Page> {
  const data = await fetchAPI(`
    query GetHomePage {
      page(id: "/", idType: URI) {
        title
        content
      }
    }
  `);

  return data.page;
}

// ===================================================
// POSTS
// ===================================================
export async function getAllPosts(count: number = 10): Promise<Post[]> {
  const data = await fetchAPI(
    `
    query GetAllPosts($count: Int) {
      posts(first: $count) {
        nodes {
          id
          title
          excerpt
          slug
          date
          content
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          categories {
            nodes {
              id
              name
              slug
            }
          }
        }
      }
    }
    `,
    { variables: { count } }
  );

  return data.posts.nodes;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!slug) return null;

  const data = await fetchAPI(
    `
    query GetPostBySlug($id: ID!) {
      post(id: $id, idType: SLUG) {
        id
        title
        excerpt
        slug
        date
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            id
            name
            slug
          }
        }
      }
    }
    `,
    {
      variables: {
        id: slug,
      },
    }
  );

  return data?.post ?? null;
}

// ===================================================
// SERVICES PAGE
// ===================================================
export async function getServicesPage(): Promise<ServicesPage | null> {
  const data = await fetchAPI(`
    query GetServicesPage {
      page(id: "/servicos", idType: URI) {
        id
        title
        pageServicesFields {
          heroTitle
          heroSubtitle
          heroBadge
          heroBackground { node { sourceUrl altText } }

          introText
          
          service1Title
          service1Image { node { sourceUrl altText } }
          service1Text
          serv1Benefit1
          serv1Benefit2
          serv1Benefit3

          service2Title
          service2Image { node { sourceUrl altText } }
          service2Text
          serv2Benefit1
          serv2Benefit2
          serv2Benefit3

          service3Title
          service3Image { node { sourceUrl altText } }
          service3Text
          serv3Benefit1
          serv3Benefit2
          serv3Benefit3

          service4Title
          service4Image { node { sourceUrl altText } }
          service4Text
          serv4Benefit1
          serv4Benefit2
          serv4Benefit3

          ctaTitle
          ctaText
          ctaButtonLabel
          ctaLink
        }
      }
    }
  `);

  return data.page ?? null;
}

// ===================================================
// ABOUT / QUEM SOMOS PAGE
// ===================================================
export async function getAboutPage(): Promise<AboutPage | null> {
  const data = await fetchAPI(`
    query GetAboutPage {
      page(id: "/quem-somos", idType: URI) {
        id
        title
        pageAboutFields {
          heroBackground {
            node {
              sourceUrl
              altText
            }
          }
          heroTitle
          heroSubtitle
          heroBadge
          introTitle
          introText
          valuesTitle
          value1Title
          value1Text
          value2Title
          value2Text
          value3Title
          value3Text
          aboutSectionTitle
          aboutSectionText
          aboutSectionBadge
          aboutSectionButton
          aboutSectionLink
          aboutBenefit1
          aboutBenefit2
          aboutBenefit3
          aboutBenefit4
          aboutSectionImage {
            node {
              sourceUrl
              altText
            }
          }
          leaderBadge
          leaderName
          leaderRole
          leaderText
          leaderImage {
            node {
              sourceUrl
              altText
            }
          }
          ctaTitle
          ctaText
          ctaButtonLabel
          ctaLink
        }
      }
    }
  `);

  return data?.page ?? null;
}

// ===================================================
// FOCO EM ESC PAGE
// ===================================================
export async function getEscPage(): Promise<FocoEscPage | null> {
  const data = await fetchAPI(`
    query GetEscPage {
      page(id: "/foco-em-esc", idType: URI) {
        pageEscFields {
          heroBackground { node { sourceUrl altText } }
          heroTitle
          heroSubtitle
          heroBadge
          escIntroText
          escCompTitulo
          cardEscTitulo
          cardEscSubtitulo
          cardEscItem1
          cardEscItem2
          cardEscItem3
          cardEscItem4
          cardEscItem5
          cardEscItem6
          cardBancoTitulo
          cardBancoSubtitulo
          cardBancoItem1
          cardBancoItem2
          cardBancoItem3
          cardBancoItem4
          cardBancoItem5
          cardBancoItem6
          escVantagensTitulo
          escVant1Titulo
          escVant1Texto
          escVant2Titulo
          escVant2Texto
          escVant3Titulo
          escVant3Texto
          escVant4Titulo
          escVant4Texto
          ctaTitle
          ctaText
          ctaButtonLabel
          ctaLink
        }
      }
    }
  `);

  return data?.page?.pageEscFields ?? null;
}

// ===================================================
// PAGE BY URI
// ===================================================
export async function getPageByUri(uri: string): Promise<Page | null> {
  const data = await fetchAPI(
    `
    query GetPageByUri($uri: ID!) {
      page(id: $uri, idType: URI) {
        id
        uri
        title
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
    `,
    { variables: { uri } }
  );

  return data?.page ?? null;
}

// ===================================================
// ALL PAGES WITH URI
// ===================================================
export async function getAllPagesWithUri(): Promise<{ uri: string }[]> {
  const data = await fetchAPI(`
    query GetAllPagesWithUri {
      pages(first: 200) {
        nodes {
          uri
        }
      }
    }
  `);

  return data?.pages?.nodes ?? [];
}

// ===================================================
// PARTNER PAGE
// ===================================================
export async function getPartnerPage(): Promise<PartnerPage | null> {
  const data = await fetchAPI(`
    query GetPartnerPage {
      page(id: "/programa-de-parceria", idType: URI) {
        id
        title
        pagePartnerFields {
          heroTitle
          heroSubtitle
          heroBadge
          heroBackground { node { sourceUrl altText } }
          partnersTitle
          partnersIntroText
          partner1
          partner2
          partner3
          partner4
          partner5
          partnersBottomText
          stepsTitle
          step1Title
          step1Text
          step2Title
          step2Text
          step3Title
          step3Text
          benefitsTitle
          benefit1Title
          benefit1Text
          benefit2Title
          benefit2Text
          benefit3Title
          benefit3Text
          benefit4Title
          benefit4Text
          benefit5Title
          benefit5Text
          formTitle
          formSubtitle
        }
      }
    }
  `);

  return data.page ?? null;
}