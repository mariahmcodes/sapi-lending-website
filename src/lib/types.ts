// ===============================
// MENU
// ===============================
export type MenuItem = {
  id: string;
  label: string;
  path: string;
  parentId: string | null;
  children: MenuItem[];
};

// ===============================
// RAW MENU (WORDPRESS)
// ===============================
export type RawMenuItem = {
  id: string;
  label: string;
  path: string;
  parentId: string | null;
  childItems?: {
    nodes: {
      id: string;
      label: string;
      path: string;
      parentId: string | null;
    }[];
  };
};

// ===============================
// MEDIA (CORRIGIDO! ACEITA null)
// ===============================
export type MediaNode = {
  node?: {
    sourceUrl?: string;
    altText?: string;
    mediaItemUrl?: string;
  } | null;
};

// ===============================
// POSTS
// ===============================
export type Post = {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  featuredImage: {
    node: {
      sourceUrl: string;
      altText?: string;
    };
  } | null;
};

// ===============================
// PÁGINAS GENÉRICAS
// ===============================
export type Page = {
  title: string;
  content: string | null;
  slug: string;
  uri: string;
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText?: string;
    } | null;
  };
};

// ===============================
// SERVICE PREVIEW
// ===============================
export type ServicePreview = {
  slug: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
};

// ===============================
// ADVANTAGE PREVIEW
// ===============================
export type AdvantagePreview = {
  title: string;
  description: string;
  icon: React.ElementType;
};

// ===========================
// FOCO EM ESC PAGE
// ===========================
export type FocoEscPage = {
    // HERO
  heroTitle?: string;
  heroSubtitle?: string;
  heroBadge?: string;
  heroBackground?: MediaNode;


  escIntroText?: string;
  escCompTitulo?: string;

  cardEscTitulo?: string;
  cardEscSubtitulo?: string;
  cardEscItem1?: string;
  cardEscItem2?: string;
  cardEscItem3?: string;
  cardEscItem4?: string;
  cardEscItem5?: string;
  cardEscItem6?: string;

  cardBancoTitulo?: string;
  cardBancoSubtitulo?: string;
  cardBancoItem1?: string;
  cardBancoItem2?: string;
  cardBancoItem3?: string;
  cardBancoItem4?: string;
  cardBancoItem5?: string;
  cardBancoItem6?: string;

  escVantagensTitulo?: string;

  escVant1Titulo?: string;
  escVant1Texto?: string;

  escVant2Titulo?: string;
  escVant2Texto?: string;

  escVant3Titulo?: string;
  escVant3Texto?: string;

  escVant4Titulo?: string;
  escVant4Texto?: string;

  ctaTitle?: string;
  ctaText?: string;
  ctaButtonLabel?: string;
  ctaLink?: string;
};

// ===============================
// SERVICES PAGE FIELDS
// ===============================
export type PageServicesFields = {
  // HERO
  heroTitle?: string;
  heroSubtitle?: string;
  heroBadge?: string;
  heroBackground?: MediaNode;

  // INTRO
  introText?: string;

  // SERVICE 1
  service1Title?: string;
  service1Image?: MediaNode;
  service1Text?: string;
  serv1Benefit1?: string;
  serv1Benefit2?: string;
  serv1Benefit3?: string;

  // SERVICE 2
  service2Title?: string;
  service2Image?: MediaNode;
  service2Text?: string;
  serv2Benefit1?: string;
  serv2Benefit2?: string;
  serv2Benefit3?: string;

  // SERVICE 3
  service3Title?: string;
  service3Image?: MediaNode;
  service3Text?: string;
  serv3Benefit1?: string;
  serv3Benefit2?: string;
  serv3Benefit3?: string;

  // SERVICE 4
  service4Title?: string;
  service4Image?: MediaNode;
  service4Text?: string;
  serv4Benefit1?: string;
  serv4Benefit2?: string;
  serv4Benefit3?: string;

  // CTA
  ctaTitle?: string;
  ctaText?: string;
  ctaButtonLabel?: string;
  ctaLink?: string;
};

// ===============================
// SERVICES PAGE FINAL
// ===============================
export type ServicesPage = {
  id: string;
  title: string;
  pageServicesFields?: PageServicesFields;
};

// ===============================
// ABOUT / QUEM SOMOS PAGE FIELDS
// ===============================
export type PageAboutFields = {
  // ===== HERO =====
  heroBackground?: MediaNode;
  heroTitle?: string;
  heroSubtitle?: string;
  heroBadge?: string;

  // ===== INTRO =====
  introTitle?: string;
  introText?: string;

  // ===== VALUES (Nossos Valores) =====
  valuesTitle?: string;
  value1Title?: string;
  value1Text?: string;
  value2Title?: string;
  value2Text?: string;
  value3Title?: string;
  value3Text?: string;

  // ===== ABOUT / ESC BLOCK =====
  aboutSectionTitle?: string;
  aboutSectionText?: string;
  aboutSectionBadge?: string;
  aboutSectionButton?: string;
  aboutSectionLink?: string;
  aboutSectionImage?: MediaNode;
  aboutBenefit1?: string;
  aboutBenefit2?: string;
  aboutBenefit3?: string;
  aboutBenefit4?: string;

  // ===== LIDERANÇA =====
  leaderBadge?: string;
  leaderName?: string;
  leaderRole?: string;
  leaderText?: string;
  leaderImage?: MediaNode;

  // ===== CTA =====
  ctaTitle?: string;
  ctaText?: string;
  ctaButtonLabel?: string;
  ctaLink?: string;
};

// ===============================
// ABOUT PAGE FINAL
// ===============================
export type AboutPage = {
  id: string;
  title: string;
  pageAboutFields?: PageAboutFields;
};

// ===============================
// PARTNER / PROGRAMA DE PARCERIA PAGE FIELDS
// ===============================
export type PagePartnerFields = {
  // HERO
  heroTitle?: string;
  heroSubtitle?: string;
  heroBadge?: string;
  heroBackground?: MediaNode;

  // PARTNERS
  partnersTitle?: string;
  partnersIntroText?: string;
  partner1?: string;
  partner2?: string;
  partner3?: string;
  partner4?: string;
  partner5?: string;
  partnersBottomText?: string;

  // STEPS
  stepsTitle?: string;
  step1Title?: string;
  step1Text?: string;
  step2Title?: string;
  step2Text?: string;
  step3Title?: string;
  step3Text?: string;

  // BENEFITS
  benefitsTitle?: string;
  benefit1Title?: string;
  benefit1Text?: string;
  benefit2Title?: string;
  benefit2Text?: string;
  benefit3Title?: string;
  benefit3Text?: string;
  benefit4Title?: string;
  benefit4Text?: string;
  benefit5Title?: string;
  benefit5Text?: string;

  // FORM
  formTitle?: string;
  formSubtitle?: string;
};

// ===============================
// PARTNER PAGE FINAL
// ===============================
export type PartnerPage = {
  id: string;
  title: string;
  pagePartnerFields?: PagePartnerFields;
};