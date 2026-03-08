import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionblog.local';

  return (
    <Html lang="en">
      <Head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />

        {/* Global meta tags */}
        <meta name="theme-color" content="#b89174" />
        <meta name="msapplication-TileColor" content="#b89174" />

        {/* Default Open Graph tags (can be overridden by pages) */}
        <meta property="og:site_name" content="Fashion Blog" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:site" content="@fashionblog" />
        <meta name="twitter:creator" content="@fashionblog" />

        {/* Canonical URL base */}
        <link rel="canonical" href={baseUrl} />

        {/* RSS Feed */}
        <link rel="alternate" type="application/rss+xml" title="Fashion Blog RSS" href="/feed.xml" />

        {/* Security headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />

        {/* Performance hints */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Fashion Blog',
              url: baseUrl,
              logo: `${baseUrl}/images/logo.webp`,
              sameAs: [
                'https://twitter.com/fashionblog',
                'https://instagram.com/fashionblog',
                'https://facebook.com/fashionblog',
                'https://pinterest.com/fashionblog'
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-555-FASHION',
                contactType: 'customer service',
                availableLanguage: 'English'
              }
            })
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Fashion Blog',
              url: baseUrl,
              description: 'Latest fashion trends, styling tips, designer profiles, and sustainable fashion insights',
              potentialAction: {
                '@type': 'SearchAction',
                target: `${baseUrl}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />

        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>
      </body>
    </Html>
  );
}