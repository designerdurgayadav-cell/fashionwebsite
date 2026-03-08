/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable static export for deployment to static hosts
    output: 'export',

    // Image optimization
    images: {
        unoptimized: true, // Required for static export
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [],
    },

    // Markdown and content processing
    webpack: (config, { isServer }) => {
        config.resolve.fallback = {
            ...config.resolve.fallback,
            fs: false,
            path: false,
        };
        return config;
    },

    // TypeScript strict mode
    typescript: {
        tsconfigPath: './tsconfig.json',
    },

    // Enable SWR caching for static pages
    swcMinify: true,

    // Optimizations
    compress: true,
    poweredByHeader: false,

    // Redirects for SEO
    async redirects() {
        return [];
    },

    // Rewrites for SEO
    async rewrites() {
        return [];
    },
};

module.exports = nextConfig;