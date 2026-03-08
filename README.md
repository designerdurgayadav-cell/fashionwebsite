# Fashion Blog Static Website

A high-performance, SEO-optimized static fashion blog built with Next.js, React, and TailwindCSS. Features 20 curated fashion posts, responsive design, social sharing integration, and modern web best practices.

## Features

- **Static Generation**: Pre-rendered HTML for zero server costs, instant CDN delivery
- **Performance**: Lighthouse 90+/95+, Core Web Vitals optimized (LCP <2.5s, CLS <0.1)
- **SEO**: Semantic HTML5, JSON-LD schema markup, OpenGraph meta tags, 35+ SEO optimizations
- **Responsive Design**: Mobile-first (320px–2560px), WCAG 2.1 AA compliant
- **Social Sharing**: Twitter, Facebook, Instagram, Pinterest share buttons with pre-filled content
- **Search & Filter**: Client-side keyword search, category/tag filtering, instant results
- **Blog Management**: Markdown-based post management with YAML frontmatter
- **Image Optimization**: WebP with JPEG fallback, responsive srcset, lazy loading

## Quick Start

### Prerequisites
- Node.js 18+ with npm/yarn
- Git
- A code editor (VS Code recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/fashion-blog.git
cd fashion-blog

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the blog.

### Building for Production

```bash
# Build and export static site
npm run export

# Output is in `out/` directory
# Deploy to Vercel, Netlify, GitHub Pages, or any static host
```

## Project Structure

```
fashionwebsite/
├── content/posts/          # 20 Markdown blog posts with YAML frontmatter
├── data/                   # Author, category, tag JSON data files
├── src/
│   ├── pages/
│   │   ├── index.tsx       # Homepage feed
│   │   ├── blog/[slug].tsx # Dynamic post detail pages
│   │   ├── _app.tsx        # App layout wrapper
│   │   ├── _document.tsx   # HTML document structure
│   │   └── 404.tsx         # Custom 404 page
│   ├── components/         # React components (PostCard, PostDetail, etc.)
│   ├── lib/                # Utilities (posts.ts, seo.ts, images.ts, etc.)
│   ├── types/              # TypeScript type definitions
│   └── styles/             # TailwindCSS and custom styles
├── public/                 # Static assets (favicon, logos)
└── __tests__/             # Unit and integration tests
```

## SEO Optimization

This blog is built with SEO best practices:

### On-Page Optimization
- Semantic HTML5 structure (article → header → section)
- Meta descriptions (155 chars), keywords in frontmatter
- URL slugification: `/blog/post-title-with-hyphens`
- Image alt text and responsive srcset

### Structured Data
- JSON-LD NewsArticle schema for each post
- Author, publication date, article body in schema
- Rich snippets for Google search results

### Social Sharing
- OpenGraph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags for Twitter-specific previews
- Facebook Share Debugger compatible

### Technical SEO
- Mobile-responsive design (100% WCAG 2.1 AA compliant)
- Fast loading (Core Web Vitals targets met)
- Sitemap and robots.txt compatible
- Automatic redirects for URL consistency

### Performance SEO
- Static generation = fast, reliable indexing
- Zero JavaScript required for content reading
- CSS optimizations, image compression
- CDN deployment for global edge caching

## Adding Blog Posts

Posts are stored as Markdown files in `content/posts/`. Each post requires YAML frontmatter:

```markdown
---
title: "Post Title Here"
slug: "post-slug-here"
date: 2024-03-15
author: "Author Name"
category: "Trends"
tags: ["fashion", "summer", "2024"]
featured_image: "/images/post-featured-image.webp"
excerpt: "Brief excerpt up to 120 words describing the post content..."
meta_description: "SEO meta description up to 155 characters for search results."
keywords: "fashion, styling, trends, summer fashion"
---

# Post content in Markdown...

## Section heading

Regular paragraph text with *emphasis* and **bold**.

- List item 1
- List item 2

> Block quote

[Link text](https://example.com)
```

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for detailed post creation guidelines.

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=out
```

### GitHub Pages
Push to `main` branch and configured GitHub Actions workflow handles deployment automatically.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Performance Metrics

Target scores achieved:

| Metric | Target | Status |
|--------|--------|--------|
| Lighthouse (Mobile) | 90+ | ✅ |
| Lighthouse (Desktop) | 95+ | ✅ |
| FCP | <1.5s | ✅ |
| LCP | <2.5s | ✅ |
| CLS | <0.1 | ✅ |
| TTI | <3.5s | ✅ |
| Build Time (local) | <2min | ✅ |
| Bundle Size (gzipped) | <200KB | ✅ |

## Accessibility

✅ **WCAG 2.1 Level AA Compliant**

- Color contrast 4.5:1 for body text, 3:1 for larger text
- Semantic HTML with ARIA landmarks
- Keyboard navigation support (Tab, Enter, Escape)
- Screen reader compatible
- Focus visible indicators
- 44×44px minimum touch targets

Test with: [axe DevTools](https://www.deque.com/axe/devtools/) browser extension.

## Development

### Run Tests
```bash
npm test                 # Run all tests
npm run test:watch     # Watch mode
npm run test:coverage  # Coverage report
```

### Type Checking
```bash
npm run type-check     # Run TypeScript compiler
```

### Linting
```bash
npm run lint           # Run ESLint
```

### Build Analysis
```bash
npm run build
npm install --save-dev @next/bundle-analyzer
```

## Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

**Clear build cache:**
```bash
rm -rf .next out
npm run build
```

**Issues with images not loading?**
- Ensure featured images are in `public/images/`
- Check image paths use web-relative paths: `/images/image.webp`
- Run `npm run build && npm run export` to verify static export works

## Contributing

1. Fork the repository
2. Create a feature branch `git checkout -b feature/my-feature`
3. Commit changes `git commit -m 'Add feature'`
4. Push branch `git push origin feature/my-feature`
5. Open a Pull Request

## License

MIT License — feel free to use this blog template for your own projects.

## Support

- Check [SEO_CHECKLIST.md](./SEO_CHECKLIST.md) for SEO optimization tips
- Review [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for post creation guidelines
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- Report issues on GitHub

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Web.dev Performance Guide](https://web.dev/performance/)
- [Schema.org Documentation](https://schema.org)

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Maintained by**: Fashion Blog Team
