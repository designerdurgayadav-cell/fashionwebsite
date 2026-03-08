# Implementation Plan: Blog Post List & Detail Pages

**Branch**: `001-post-list-detail` | **Date**: 2026-03-08 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `/specs/001-post-list-detail/spec.md`

**Context**: Building a static fashion blog website with SEO-friendly architecture and content-optimized pages for discovery and engagement.

## Summary

This feature implements the core blog functionality: a static homepage displaying 20 fashion blog posts in a filterable/searchable feed (P1), with dedicated detail pages for each post containing complete content, rich media, author info, and social sharing integration (P1). Secondary features include category/tag filtering, keyword search, responsive mobile design, and social media integration with pre-filled share templates. The entire site is generated as static HTML/CSS/JavaScript files at build time with zero server requirements, optimizing for performance (Core Web Vitals targets: LCP <2.5s, CLS <0.1) and SEO (semantic HTML5, JSON-LD NewsArticle schema, OpenGraph tags, URL slugification). Built with fashion/lifestyle keyword optimization in mind for organic search visibility.

## Technical Context

**Language/Version**: JavaScript/TypeScript (Node.js 18+); target ES2020 for modern browser compatibility

**Primary Dependencies**: 
- Static Site Generator: Next.js 14+ (with `next export` for static generation) OR Hugo/11ty as alternatives
- UI Framework: React 18+  
- Styling: TailwindCSS 3.x (Utility-first CSS for responsive design and rapid UI iteration)
- Content Format: Markdown with YAML frontmatter for SEO metadata (title, slug, keywords, description, author, date, featured_image, category, tags)
- Image Processing: Next.js Image Optimization / Sharp for WebP conversion, responsive srcset generation
- SEO: next-seo or manual JSON-LD schema generation for structured data
- Testing: Jest for unit tests, Cypress or Playwright for E2E (optional for static site)
- Build/Deploy: npm/yarn for package management; deployed to Vercel/Netlify/GitHub Pages

**Storage**: 
- Posts stored as Markdown files in `content/posts/` directory with YAML frontmatter
- Authors stored as JSON in `data/authors.json` 
- Categories/Tags stored as JSON in `data/taxonomy.json` or derived from frontmatter
- No database required (entire site pre-rendered at build time)

**Testing**: 
- Unit tests: Jest (component logic, utilities)
- E2E tests: Cypress/Playwright (navigation, filtering, responsive layout) - optional/nice-to-have for static sites
- Performance tests: Lighthouse CI integration in build pipeline
- Accessibility tests: axe DevTools, manual WCAG 2.1 AA validation

**Target Platform**: Web (Static Hosting)
- Primary: Vercel or Netlify (built-in CI/CD, automatic deployments, CDN)
- Alternative: GitHub Pages (free, simple setup)
- Deployment: Pre-built HTML/CSS/JS served over edge CDN with 1-year cache for versioned assets, 5-min cache for HTML

**Project Type**: Static Site Generator / Blog Application (content-driven web application with client-side interactivity)

**Performance Goals** (from Constitution):
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s  
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s
- Lighthouse Performance Score: 90+ (mobile), 95+ (desktop)
- Build time: < 2 minutes (local), < 5 minutes (CI/CD)
- All internal links verified: 0 404 errors, 0 broken links

**Constraints**:
- Static generation completed at build time only (no server-side rendering during request)
- All filtering/search executed client-side (JSON data embedded in page OR fetched from `/api/posts.json`)
- Images compressed: max 100KB (homepage hero), 50KB (card images), 200KB (post detail images)
- Bundle size: Keep JS bundle < 200KB (gzipped) for 4G performance
- CSS: Critical path CSS inlined in HTML head; defer non-critical styles with `rel="print"` or async loading

**Scale/Scope**: 
- Initial launch: 20 fashion/lifestyle blog posts
- Author pool: 1-5 authors
- Categories: 3-5 fashion categories (e.g., Trends, Styling Tips, Designer Profiles, Lookbooks, Sustainability)
- Target audience: Fashion-conscious readers, potential customers
- Growth: Designed to scale to 100+ posts without performance degradation (static generation handles this efficiently)

## Constitution Check ✅

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I: Performance-First Architecture ✅ PASS
- **Requirement**: Static generation + CDN + lazy loading + image compression  
- **Plan Compliance**: Implemented via Next.js Export (static generation), Vercel/Netlify CDN, Next.js Image component (lazy load + srcset), WebP + JPEG optimization with Sharp
- **Targets Met**: FCP <1.5s, LCP <2.5s, CLS <0.1, TTI <3.5s, Lighthouse 90+/95+

### Principle II: Semantic Content Structure ✅ PASS  
- **Requirement**: HTML5 semantic hierarchy (article → header → section), meta tags, JSON-LD, URL slugs, meta descriptions (155 chars)
- **Plan Compliance**: React components structure with semantic HTML tags; Markdown frontmatter captures title/description/keywords; JSON-LD schema generation for NewsArticle; URL slugification via post slug field; YAML frontmatter enforces 155-char description field
- **Schema Support**: schema.org/NewsArticle with author, datePublished, articleBody, keywords properties

### Principle III: Mobile-Responsive Design ✅ PASS
- **Requirement**: Mobile-first, WCAG 2.1 AA, 4 breakpoints (320/768/1024/1440px), 44×44px touch targets, no horizontal scroll, rem-based font sizing
- **Plan Compliance**: TailwindCSS mobile-first utilities; design system enforces rem font sizing with 16px base; responsive images with srcset; 4 breakpoints via Tailwind config; WCAG AA color contrast ratios in design tokens

### Principle IV: Social & Accessibility Integration ✅ PASS
- **Requirement**: OpenGraph tags (og:title/description/image/url), 4 social share buttons (Twitter/Facebook/Instagram/Pinterest), ARIA labels, semantic HTML, 4.5:1 contrast, keyboard navigation
- **Plan Compliance**: next-seo or manual OG meta tag injection; share button components with aria-label attributes; accessible SVG icons; keyboard-navigable menu/search; color palette enforces WCAG AA contrast

### Principle V: Content & Data Governance ✅ PASS
- **Requirement**: 20-post schema, structured JSON/Markdown, category/tag taxonomy, static detail pages, no server-side rendering  
- **Plan Compliance**: 20 Markdown posts with consistent frontmatter schema; JSON files for authors/categories/tags; static generation means each post outputs to `/blog/[slug]/index.html`; filtering/search run client-side via embedded JSON

**GATE STATUS**: ✅ **PASS** - All 5 principles fully satisfied. No violations or exceptions.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-post-list-detail/
├── plan.md                      # This file (Phase 0/1 output)
├── spec.md                      # Feature specification (input)
├── research.md                  # Phase 0 output (research findings)
├── data-model.md                # Phase 1 output (entities & schema)
├── contracts/
│   ├── post-api.md              # Post data contract (JSON schema)
│   ├── author-api.md            # Author data contract  
│   └── rss-feed.md              # RSS/Sitemap contract (optional)
├── quickstart.md                # Phase 1 output (local dev setup)
├── checklists/requirements.md   # spec validation checklist
└── tasks.md                     # Phase 2 output (task breakdown) - NOT created by /speckit.plan
```

### Source Code (repository root)

```text
fashionwebsite/
├── content/
│   └── posts/                   # Markdown post files
│       ├── 001-post-slug.md     # Example: title, date, author, tags, featured image in YAML frontmatter
│       ├── 002-post-slug.md
│       └── ... (20 posts total)
│
├── data/
│   ├── authors.json             # Author profiles: name, bio, email, social handles, image
│   ├── categories.json          # Category taxonomy: name, slug, description, color/icon
│   └── tags.json                # Tag list (optional; can derive from post frontmatter)
│
├── src/
│   ├── pages/
│   │   ├── index.tsx            # Homepage: post feed with filtering/search
│   │   ├── blog/
│   │   │   └── [slug].tsx       # Dynamic post detail page (generates /blog/[slug].html)
│   │   ├── _document.tsx        # HTML document structure (global head tags)
│   │   ├── _app.tsx             # App wrapper, layout, global styles
│   │   └── 404.tsx              # Custom 404 page
│   │
│   ├── components/
│   │   ├── PostCard.tsx         # Post card component (title, image, excerpt, date, category)
│   │   ├── PostFeed.tsx         # Post list with pagination/infinite scroll
│   │   ├── PostDetail.tsx       # Post detail page layout (article, metadata, navigation)
│   │   ├── SearchFilter.tsx     # Search/category/tag filter UI
│   │   ├── SocialShare.tsx      # Social share buttons (Twitter/Facebook/Instagram/Pinterest)
│   │   ├── Navigation.tsx       # Header navigation
│   │   ├── Footer.tsx           # Footer with author/social links
│   │   └── SEO.tsx              # Wrapper for next-seo or manual OG tag injection
│   │
│   ├── lib/
│   │   ├── posts.ts             # Utilities: read posts from filesystem, parse frontmatter, sort/filter
│   │   ├── authors.ts           # Load author data
│   │   ├── taxonomy.ts          # Load categories/tags
│   │   ├── seo.ts               # Schema generation (JSON-LD NewsArticle)
│   │   ├── images.ts            # Image optimization utilities (WebP conversion, srcset generation)
│   │   └── api.ts               # Build-time data serialization for client-side filtering
│   │
│   ├── styles/
│   │   ├── globals.css          # TailwindCSS directives, custom properties, utility overrides
│   │   └── [feature].module.css # Component-scoped styles (optional, prefer Tailwind utilities)
│   │
│   └── types/
│       ├── post.ts              # TypeScript types: Post, PostMetadata, Author, Category, Tag
│       └── api.ts               # API response types
│
├── public/
│   ├── images/                  # Static images (favicon, logos, social cards)
│   └── posts/                   # Post featured images (can also use external CDN)
│
├── __tests__/
│   ├── unit/
│   │   ├── lib.posts.test.ts    # Test post parsing, filtering, sorting
│   │   ├── lib.seo.test.ts      # Test schema generation
│   │   └── lib.images.test.ts   # Test image optimization
│   │
│   ├── integration/
│   │   ├── pages.index.test.ts  # Test homepage rendering, filtering
│   │   └── pages.blog.test.ts   # Test post detail rendering
│   │
│   └── e2e/ (optional)
│       ├── feed-navigation.cy.ts
│       └── social-sharing.cy.ts
│
├── next.config.js               # Next.js configuration (image optimization, export settings)
├── tailwind.config.js           # TailwindCSS configuration (breakpoints, color palette, font sizes)
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies: next, react, tailwindcss, sharp, etc.
├── .env.example                 # Example environment variables (post directory, CDN URL, etc.)
└── README.md                    # Development setup, build/deploy instructions, SEO guidelines

```

**Structure Decision**: 
- **Selected**: Single Next.js SPA with static export (Option 1 adapted for static generation)
- **Rationale**: 
  - Next.js with `next export` provides zero-effort static generation + automatic image optimization
  - React enables component reuse (PostCard, PostDetail, SearchFilter, SocialShare)
  - TailwindCSS dramatically reduces CSS size and enables mobile-first responsive design
  - File-based Markdown content (no database) aligns with static generation philosophy
  - Client-side filtering (JSON data embedded or fetched) maintains zero server costs
  - Lighthouse CI integration validates performance on every build (automated compliance with Constitution)
  - Markdown + YAML frontmatter is SEO-friendly and author-accessible (write in any editor)

---

## Phases Overview

### Phase 0: Outline & Research

**Goal**: Investigate unknowns, design patterns, and best practices for static fashion blog with SEO optimization

**Unknowns to resolve** (if any):
- N/A - Technical Context is fully specified above

**Design research topics**:
1. StaticSiteGenerator Comparison: Next.js Export vs Hugo vs 11ty (evaluation of trade-offs)
2. SEO Best Practices for Fashion Blogs: keyword optimization, metadata fields, rich snippets, structure
3. Image Optimization Strategies: WebP fallbacks, responsive srcset generation, CDN integration
4. Client-Side Search Implementation: embedding JSON data vs external API
5. Social Sharing Meta Tags: OpenGraph validation, Twitter Cards, Pinterest rich pins

**Output**: `research.md` with findings and recommendations

---

### Phase 1: Design & Contracts

**Goal**: Define data models, API contracts, and development quickstart

**Deliverables**:

1. **data-model.md**: Entity definitions
   - Post: id, slug, title, featured_image, excerpt, body, date, author (ref), category, tags[], keywords, meta_description
   - Author: id, name, bio, email, image_url, social_handles { twitter, instagram, facebook, pinterest }
   - Category: id, name, slug, description
   - Tag: id, name, slug

2. **contracts/** - API & data structure contracts:
   - `post-api.md`: Post JSON schema, example post object structure
   - `author-api.md`: Author data structure
   - `taxonomy-api.md`: Category/tag response format

3. **quickstart.md**: Local development setup
   - Clone repo, install dependencies (npm install)
   - Create `content/posts/` directory with sample `.md` files
   - `npm run dev` to start dev server
   - `npm run build` to generate static files
   - `npm run export` to prepare for deployment

**Action**: Generate these files after completing Phase 0 research

---

## Notes & Decisions

✅ **No Constitution violations** - All 5 principles fully satisfied

✅ **Scope clearly bounded** - 20 posts, 5 user stories, static generation only

✅ **Performance budgets defined** - Lighthouse targets, build time limits, bundle size constraints

✅ **SEO fully integrated** - Markdown frontmatter for keywords, OpenGraph tags, JSON-LD schema, semantic HTML, responsive images

✅ **Mobile-first from the start** - Responsive design built into component architecture with TailwindCSS

---

**Ready for Phase 0 Research** (if deeper investigation needed) or **Phase 1 Design** (proceed with data-model.md, contracts, quickstart.md)
