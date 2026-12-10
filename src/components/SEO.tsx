import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const SITE_URL = "https://www.kuboweb.com.br";
const SITE_NAME = "Kubo Web";
const OG_IMAGE = "https://www.kuboweb.com.br/og-image.png";

const SEO = ({ title, description, path = "/", noindex = false, jsonLd }: SEOProps) => {
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;

  const breadcrumbItems = [{ name: "Início", url: SITE_URL }];

  if (path.startsWith("/servicos/") && path !== "/servicos") {
    breadcrumbItems.push({ name: "Serviços", url: `${SITE_URL}/servicos` });
  } else if (path.startsWith("/portfolio/")) {
    breadcrumbItems.push({ name: "Projetos", url: `${SITE_URL}/portfolio` });
  } else if (path.startsWith("/criacao-de-sites-")) {
    breadcrumbItems.push({ name: "Atendimento", url: `${SITE_URL}/atendimento` });
  }

  if (path !== "/") {
    breadcrumbItems.push({ name: title, url });
  }

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={noindex || !["www.kuboweb.com.br","kuboweb.com.br"].includes(location.hostname) ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1"}
      />
      <html lang="pt-BR" />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:secure_url" content={OG_IMAGE} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_BR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:image:alt" content={fullTitle} />

      <script type="application/ld+json">{JSON.stringify(breadcrumbLd)}</script>
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default SEO;
