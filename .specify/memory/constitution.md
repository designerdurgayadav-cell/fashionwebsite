# Fashion Blog Static Website Constitution

<!-- Sync Impact Report: Initial Constitution v1.0.0
     - Ratified: 2026-03-08
     - Created 5 core principles around performance, content structure, responsive design, accessibility, and social integration
     - Defined technology stack and performance standards
     - Established development workflow and content guidelines
     - Templates: plan, spec, tasks require alignment review
-->

## Core Principles

### I. Performance-First Architecture
Every page component MUST prioritize rapid load times and optimal user experience. Image assets require compression (JPEG/WebP for photos, SVG for icons). Lazy loading mandatory for below-the-fold images. Core Web Vitals targets: LCP <2.5s, FID <100ms, CLS <0.1. Static generation preferred over dynamic rendering; CDN deployment required for all assets.

### II. Semantic Content Structure
Blog post hierarchy MUST follow semantic HTML5 (article → header → section). Every post requires: unique title, publication date, author, category tags, meta description (155 chars max), OpenGraph tags. URL slugification mandatory. Structured data (JSON-LD schema.org/NewsArticle) required for SEO compliance and rich snippets in search results.

### III. Mobile-Responsive Design
Mobile-first CSS-first development required. All layouts MUST pass WCAG 2.1 AA responsive testing (320px–2560px viewport range). Breakpoints: mobile (320px), tablet (768px), desktop (1024px), large (1440px). Touch targets minimum 44×44px. No horizontal scroll on any viewport. Font sizing in rem units with 16px base only.

### IV. Social & Accessibility Integration
All blog posts MUST include OpenGraph meta tags (og:title, og:description, og:image, og:url) for social sharing. Social share buttons (Twitter, Facebook, Instagram, Pinterest) present on every post detail page. Accessible icon links (aria-labels required). WCAG 2.1 AA minimum: semantic HTML, ARIA landmarks, keyboard navigation, color contrast 4.5:1 text ratio.

### V. Content & Data Governance
Blog content stored as structured JSON or Markdown frontmatter; 20 initial posts curated with consistent schema. Each post includes: title, slug, date, author, category, tags, featured image (1200×630px min), excerpt, body content, social media handles. Category taxonomy maintained; tags system enforced. Dynamic detail pages generated statically per post; no server-side rendering.

## Technology Stack & Performance Standards

**Core Technologies**: Static Site Generator (Next.js Export / Hugo / 11ty), React/Vue components, TailwindCSS or modern CSS framework, Markdown for content.

**Image Optimization**: WebP primary format with JPEG fallback; max 100KB homepage hero, 50KB card images, 200KB blog post images. Responsive srcset attributes required. Critical CSS inlined; defer non-critical styles.

**Performance Targets**:
- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- Time to Interactive (TTI): <3.5s
- Lighthouse score minimum: 90 (mobile), 95 (desktop)

**Hosting & CDN**: Deploy to static host (Vercel, Netlify, GitHub Pages). Enable Brotli compression. Cache headers: 1 year for versioned assets, 5 min for HTML.

## Development Workflow & Quality Standards

**Content Creation**: Posts reviewed for grammar, fact accuracy (if applicable), image copyright clearance. Social media handles verified per post. Category/tag taxonomy validated before merge.

**Code Review Gates**: All changes require performance audit (Lighthouse + WebPageTest). Accessibility validation (axe DevTools). Cross-browser testing on Chrome, Firefox, Safari, Edge. Responsive testing across 4 breakpoints.

**Build Process**: Static generation must complete <2min locally, <5min in CI/CD. Error threshold: 0 broken links, 0 404s, 0 console errors in production builds.

## Social Media Link Guidelines

Every post detail page MUST display:
- Instagram, Twitter/X, Facebook, Pinterest share buttons (click to post with pre-filled excerpt + link)
- Author social handles (if applicable) in byline
- Suggested posts sidebar leveraging category/tag relationships
- Schema markup (NewsArticle + CreativeWork) for shared link previews

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

**Authority**: This Constitution supersedes all other practices and guidelines. Amendments require documented rationale, community review, and decision log entry.

**Amendment Process**:
1. Propose change with JSON diff of modified principles
2. Technical review: consistency across all templates and CI/CD checks
3. Ratification: document new version with bump type (MAJOR/MINOR/PATCH)
4. Propagation: update `.specify/templates/` files and rebuild all artifacts

**Compliance Review**: Every sprint, verify adherence via automated Lighthouse CI + manual content audit. Flag any Principle violations in commit messages for tracking.

**Version Guidance**: Follow SemVer. MAJOR bump for principle removal or redefinition breaking prior guidance; MINOR for new principle/section addition; PATCH for wording/clarity only.

---

**Version**: 1.0.0 | **Ratified**: 2026-03-08 | **Last Amended**: 2026-03-08
