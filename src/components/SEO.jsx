import { Helmet } from 'react-helmet-async';

export default function SEO({
  title,
  description,
  canonical,
  ogImage,
  structuredData
}) {
  const baseUrl = 'https://yourdomain.com';
  const fullTitle = title ? `${title} | شركة المهندس للمعدات الثقيلة` : 'شركة المهندس للمعدات الثقيلة';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={`${baseUrl}${canonical}`} />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ar_EG" />
      {canonical && <meta property="og:url" content={`${baseUrl}${canonical}`} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}
