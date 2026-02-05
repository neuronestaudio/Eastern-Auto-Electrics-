import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  type?: string;
  image?: string;
}

const defaultTitle = "EASTERN AUTO ELECTRICS | Sydney Electricians 24/7";
const defaultDescription = "Professional electrical services across Sydney. Licensed, insured electricians for residential, commercial & industrial. 24/7 emergency. Free quotes.";

export function SEOHead({
  title = defaultTitle,
  description = defaultDescription,
  canonical = "",
  type = "website",
  image = "/og-image.jpg",
}: SEOHeadProps) {
  const siteUrl = "https://easternautelectrics.com.au";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": siteUrl,
    name: "EASTERN AUTO ELECTRICS",
    description: defaultDescription,
    url: siteUrl,
    telephone: "0424479303",
    email: "info@easternautelectrics.com.au",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sydney",
      addressRegion: "NSW",
      addressCountry: "AU",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Sydney",
      },
      {
        "@type": "Place",
        name: "Inner West",
      },
    ],
    serviceType: [
      "Electrical Services",
      "Emergency Electrician",
      "Bathroom Renovations",
      "Commercial Tiling",
      "Pool Tiling",
    ],
    openingHours: ["Mo-Fr 07:00-17:00", "Sa 08:00-14:00"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "50",
    },
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={`${siteUrl}${canonical}`} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`${siteUrl}${canonical}`} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:site_name" content="NZI Tiling & Waterproofing" />
      <meta property="og:locale" content="en_AU" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />

      {/* Additional SEO */}
      <meta name="geo.region" content="AU-NSW" />
      <meta name="geo.placename" content="Sydney, NSW" />
      <meta name="robots" content="index, follow" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
