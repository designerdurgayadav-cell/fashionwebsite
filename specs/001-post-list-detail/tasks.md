---
description: "Implementation tasks for Blog Post List & Detail Pages feature"
---

# Tasks: Blog Post List & Detail Pages

**Input**: Design documents from `/specs/001-post-list-detail/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md, data-model.md, contracts/
**Status**: Ready for implementation
**Created**: 2026-03-08

## Format: `- [ ] [TaskID] [P?] [Story] Description — file path`

- **[P]**: Parallelizable task (different files, no dependencies on incomplete tasks)
- **[Story]**: User story identifier (US1, US2, US3, US4, US5)
- Include exact file paths in descriptions
- Each task is independently actionable by a developer

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize Next.js project with core configurations and dependencies

- [ ] T001 Create Next.js project with TypeScript, Tailwind, and static export configuration — `package.json`, `next.config.js`, `tsconfig.json`
- [ ] T002 [P] Install dependencies: react, react-dom, next, sharp, tailwindcss, postcss, autoprefixer — `package.json`
- [ ] T003 [P] Initialize TailwindCSS configuration with 4 responsive breakpoints (320px, 768px, 1024px, 1440px) — `tailwind.config.js`
- [ ] T004 [P] Create tsconfig.json with ES2020 target and strict mode enabled — `tsconfig.json`
- [ ] T005 Configure Next.js for static export: set `output: 'export'` and image optimization — `next.config.js`
- [ ] T006 [P] Create project directory structure: content/, data/, src/pages/, src/components/, src/lib/, src/types/, public/, __tests__/ — repository structure
- [ ] T007 [P] Set up GitHub workflows for build validation and Lighthouse CI (optional, nice-to-have for performance monitoring) — `.github/workflows/`
- [ ] T008 Create .env.example with environment variables: NEXT_PUBLIC_BLOG_TITLE, NEXT_PUBLIC_CDN_URL — `.env.example`
- [ ] T009 Create README.md with development setup, build/deploy instructions, and SEO guidelines — `README.md`

**Checkpoint**: Project structure initialized, dependencies installed, Next.js and TailwindCSS configured ✓

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared infrastructure and utilities that ALL user stories depend on

⚠️ **CRITICAL**: No user story work can begin until this phase is complete

- [ ] T010 Create TypeScript types for Post, AuthorMetadata, Category, Tag, SocialShare — `src/types/post.ts`
- [ ] T011 [P] Create TypeScript types for API responses and internal data structures — `src/types/api.ts`
- [ ] T012 [P] Create data/authors.json with 1-5 author profiles (name, bio, email, social_handles{twitter,instagram,facebook}, profile_image_url) — `data/authors.json`
- [ ] T013 [P] Create data/categories.json with 3-5 fashion categories (name, slug, description) — `data/categories.json`
- [ ] T014 [P] Create 20 sample Markdown posts in content/posts/ with YAML frontmatter: title, slug, date, author, category, tags[], featured_image, excerpt (120 words max), meta_description (155 chars), body — `content/posts/*.md` (20 files)
- [ ] T015 Create posts.ts utility: read/parse Markdown from filesystem, extract frontmatter, return Post[] sorted by date — `src/lib/posts.ts`
- [ ] T016 [P] Create authors.ts utility: load authors.json, map author references in posts to author objects — `src/lib/authors.ts`
- [ ] T017 [P] Create taxonomy.ts utility: load categories.json, build tag list from post frontmatter, provide tag/category lookup functions — `src/lib/taxonomy.ts`
- [ ] T018 Create seo.ts utility: generate JSON-LD NewsArticle schema for each post with author, datePublished, articleBody, keywords — `src/lib/seo.ts`
- [ ] T019 [P] Create images.ts utility: generate responsive srcset for featured images, determine WebP fallback strategy — `src/lib/images.ts`
- [ ] T020 [P] Create api.ts utility: serialize posts/authors/categories to JSON at build time for client-side filtering/search — `src/lib/api.ts`
- [ ] T021 Create _app.tsx with global layout, navigation bar placeholder, footer placeholder, global TailwindCSS styles — `src/pages/_app.tsx`
- [ ] T022 Create _document.tsx with semantic HTML5 structure, global meta tags (charset, viewport, description), OpenGraph fallbacks — `src/pages/_document.tsx`
- [ ] T023 [P] Create src/styles/globals.css with TailwindCSS directives, CSS variables for colors/spacing/fonts, custom utility classes — `src/styles/globals.css`
- [ ] T024 Create 404.tsx custom error page with helpful message and navigation links back to homepage/feed — `src/pages/404.tsx`

**Checkpoint**: Foundation ready — all utilities, types, sample content, and global styles complete. User story implementation can now begin in parallel ✓

---

## Phase 3: User Story 1 — Browse Post Feed (Priority: P1) 🎯 MVP

**Goal**: Homepage displays 20 fashion blog posts in a filterable/searchable feed with sorting and pagination

**Independent Test**: Land on homepage, verify 10+ post cards display with title/image/excerpt/author/date, test sorting by date and filtering by category

**Tasks**:

- [ ] T025 [US1] [P] Create PostCard.tsx component: render individual post with title, featured image (1200×630px min), excerpt (120 words), author name, publication date, category tag, responsive image handling — `src/components/PostCard.tsx`
- [ ] T026 [US1] Create PostFeed.tsx component: list post cards with pagination (show 10 per page) or infinite scroll, accept posts[], onPostClick callback — `src/components/PostFeed.tsx`
- [ ] T027 [US1] Create Navigation.tsx header component: logo/site title, nav links (Home, Posts, About, Contact), mobile hamburger menu, responsive sticky header — `src/components/Navigation.tsx`
- [ ] T028 [US1] Create Footer.tsx with blog description, author links, social media links, copyright — `src/components/Footer.tsx`
- [ ] T029 [US1] Create SEO.tsx wrapper component: inject OpenGraph meta tags (og:title, og:description, og:image, og:url) for homepage — `src/components/SEO.tsx`
- [ ] T030 [US1] Create index.tsx (homepage): call getStaticProps to load all posts via posts.ts, render Navigation + PostFeed + Footer, pass posts to PostFeed — `src/pages/index.tsx`
- [ ] T031 [US1] Implement getStaticProps in index.tsx: load posts, sort by date descending, return as props, enable ISR (revalidate: 3600) — `src/pages/index.tsx`
- [ ] T032 [US1] [P] Add category filtering logic to PostFeed: onChange handler filters posts by selected category, default "All Categories" shows all — `src/components/PostFeed.tsx`
- [ ] T033 [US1] [P] Add date sorting UI to PostFeed: dropdown (Newest First / Oldest First), re-sort posts on selection — `src/components/PostFeed.tsx`
- [ ] T034 [US1] [P] Add responsive image optimization to PostCard: use next/image with Image component, set width/height, enable lazy loading, generate srcset — `src/components/PostCard.tsx`
- [ ] T035 [US1] [P] Add skeleton/placeholder state to PostCard while images load (optional gray placeholder or animated skeleton) — `src/components/PostCard.tsx`
- [ ] T036 [US1] Add click handler to PostCard: link to `/blog/[slug]` detail page (Next.js dynamic route) — `src/components/PostCard.tsx`
- [ ] T037 [US1] Test index.tsx homepage rendering: verify 10+ posts display, verify filtering/sorting works, verify images lazy-load, verify responsive layout on mobile/tablet/desktop — `__tests__/integration/pages.index.test.ts`

**Checkpoint**: Homepage displays post feed with filtering, sorting, pagination, and responsive images ✓

---

## Phase 4: User Story 2 — Read Individual Post Details (Priority: P1)

**Goal**: Dedicated detail page for each post with full content, semantic HTML, author info, tags, and navigation

**Independent Test**: Click a post from feed, verify detail page shows complete content with metadata, heading hierarchy, next/previous navigation

**Tasks**:

- [ ] T038 [US2] Create PostDetail.tsx component: layout for article (semantic <article> tag), header (title, featured image, date, author bio, category, tags), body content with proper HTML structure (h2/h3, ul/ol, blockquote) — `src/components/PostDetail.tsx`
- [ ] T038 [US2] Create [slug].tsx dynamic page: getStaticPaths returns all post slugs, getStaticProps loads specific post, render Navigation + PostDetail + Footer — `src/pages/blog/[slug].tsx`
- [ ] T039 [US2] Implement getStaticPaths in [slug].tsx: generate /blog/[slug] route for each of 20 posts — `src/pages/blog/[slug].tsx`
- [ ] T040 [US2] Implement getStaticProps in [slug].tsx: load post by slug, load author data, load category/tags, return as props — `src/pages/blog/[slug].tsx`
- [ ] T041 [US2] Add semantic HTML structure to PostDetail: <article>, <header> with metadata, <section> for body content, proper heading hierarchy (h1=title, h2/h3 in body) — `src/components/PostDetail.tsx`
- [ ] T042 [US2] [P] Parse Markdown body and render as HTML with proper formatting: handle headings, lists, blockquotes, emphasis, links (use remark/react-markdown if needed) — `src/components/PostDetail.tsx`
- [ ] T043 [US2] [P] Add table of contents component: scan heading hierarchy, generate anchor links, enable quick navigation to sections — `src/components/PostDetail.tsx` or separate `TableOfContents.tsx`
- [ ] T044 [US2] [P] Add "Next Post" and "Previous Post" navigation links at end of post, link to adjacent posts by date — `src/components/PostDetail.tsx`
- [ ] T045 [US2] [P] Add breadcrumb navigation: Home > Blog > [Post Title], Home > [Current Page] — `src/components/Navigation.tsx` or separate `Breadcrumb.tsx`
- [ ] T046 [US2] [P] Add featured image optimization to PostDetail: next/image with responsive sizes, proper aspect ratio, lazy loading — `src/components/PostDetail.tsx`
- [ ] T047 [US2] Add author bio/profile section to PostDetail: display author name, bio, profile image, social links (from authors.json) — `src/components/PostDetail.tsx`
- [ ] T048 [US2] Add category and tags display: link to category/tag filtered feed (implement in next phase US4) — `src/components/PostDetail.tsx`
- [ ] T049 [US2] Inject SEO.tsx with post-specific meta tags: og:title (post title), og:description (excerpt), og:image (featured image URL), og:url (post URL) — `src/pages/blog/[slug].tsx`
- [ ] T050 [US2] Inject JSON-LD NewsArticle schema into head: call seo.ts generateNewsArticleSchema(), include author, datePublished, articleBody, keywords — `src/pages/blog/[slug].tsx`
- [ ] T051 [US2] Test [slug].tsx post detail page: click from feed works, content displays correctly, metadata visible, next/previous links work, breadcrumb present — `__tests__/integration/pages.blog.test.ts`

**Checkpoint**: Detail pages for all posts render with full content, semantic HTML, metadata, and navigation ✓

---

## Phase 5: User Story 3 — Share Posts via Social Media (Priority: P2)

**Goal**: Social share buttons (Twitter, Facebook, Instagram, Pinterest) with pre-filled content on detail pages

**Independent Test**: Click share buttons on detail page, verify share dialogs open with correct pre-filled content (title, excerpt, image, URL)

**Tasks**:

- [ ] T052 [US3] [P] Create SocialShare.tsx component: render 4 share buttons (Twitter/X, Facebook, Instagram, Pinterest) with aria-labels, dark/light theme support — `src/components/SocialShare.tsx`
- [ ] T053 [US3] [P] Implement Twitter share: generate pre-filled tweet URL with post title (max 280 chars), excerpt, and post URL using Twitter intent URL — `src/components/SocialShare.tsx`
- [ ] T054 [US3] [P] Implement Facebook share: use Facebook Sharer with pre-filled og:title, og:description, og:image from page meta tags — `src/components/SocialShare.tsx`
- [ ] T055 [US3] [P] Implement Pinterest share: generate Pinterest pin URL with post image, description, and source URL (Pinterest rich pins) — `src/components/SocialShare.tsx`
- [ ] T056 [US3] [P] Implement Instagram share: link to Instagram share (note: Instagram doesn't have direct share intent, use "Copy URL" or mention in bio) — `src/components/SocialShare.tsx`
- [ ] T057 [US3] Add SocialShare component to PostDetail layout: display below post title and metadata, before or after body content — `src/components/PostDetail.tsx`
- [ ] T058 [US3] Add SocialShare styling: responsive icon layout, hover/focus effects, accessibility for keyboard navigation — `src/components/SocialShare.tsx`
- [ ] T059 [US3] Validate OpenGraph meta tags on all detail pages: og:title, og:description, og:image, og:url present and correct — `src/pages/blog/[slug].tsx`
- [ ] T060 [US3] Test social sharing: click each button, verify share dialog/intent opens with correct pre-filled content — `__tests__/integration/pages.blog.test.ts` (sharing tests)

**Checkpoint**: Social share buttons functional on all post detail pages with pre-filled content ✓

---

## Phase 6: User Story 5 — Responsive Mobile Experience (Priority: P2)

**Goal**: Fully responsive design across mobile (320px), tablet (768px), desktop (1024px), and large screens (1440px)

**Independent Test**: View site at 320px, 768px, 1024px, 1440px viewports, verify layout adapts, text readable, images scale, navigation works

**Tasks**:

- [ ] T061 [US5] [P] Test responsive breakpoints: verify layout adapts at 320px (mobile), 768px (tablet), 1024px (desktop), 1440px (large desktop) — browser devtools, actual devices
- [ ] T062 [US5] [P] Refine PostCard component for mobile: stack image/title/excerpt vertically on small screens, ensure touch targets (text/buttons) are 44×44px minimum — `src/components/PostCard.tsx`
- [ ] T063 [US5] [P] Refine PostFeed component for mobile: reduce padding/margins on small screens, adjust card grid (1 col mobile, 2 col tablet, 3 col desktop) — `src/components/PostFeed.tsx`
- [ ] T064 [US5] [P] Refine Navigation.tsx for mobile: hamburger menu on <768px, responsive logo sizing, ensure nav links are touchable — `src/components/Navigation.tsx`
- [ ] T065 [US5] [P] Refine PostDetail.tsx for mobile: single-column layout on mobile, optional sidebar on tablet/desktop, adjust image sizes — `src/components/PostDetail.tsx`
- [ ] T066 [US5] [P] Verify responsive images: responsive srcset loads appropriate sizes (no oversized images on mobile, no pixelated on desktop) — `src/lib/images.ts`
- [ ] T067 [US5] [P] Verify font sizing: all text uses rem units with 16px base, minimum 16px on mobile, no text cutoff, proper line-height for readability — `src/styles/globals.css`
- [ ] T068 [US5] [P] Ensure no horizontal scroll: test on actual mobile devices (320px viewport), verify no overflow issues — browser devtools, physical devices
- [ ] T069 [US5] [P] Test touch interaction: verify all buttons/links have 44×44px minimum tap targets on mobile — accessibility testing
- [ ] T070 [US5] Validate color contrast: verify WCAG 2.1 AA compliance (4.5:1 for normal text, 3:1 for large text) using axe DevTools or Lighthouse — `src/styles/globals.css`, design tokens
- [ ] T071 [US5] Test responsive images on mobile: download page on 4G connection, verify images don't cause layout shift (CLS < 0.1) — browser devtools, real device testing

**Checkpoint**: Site fully responsive and accessible across all viewports and devices ✓

---

## Phase 7: User Story 4 — Search & Filter Posts (Priority: P3)

**Goal**: Keyword search and category/tag filtering with real-time results

**Independent Test**: Enter search terms, select filters, verify results update instantly showing only matching posts

**Tasks**:

- [ ] T072 [US4] Create SearchFilter.tsx component: search input + category dropdown + tag checkboxes, onChange handlers update parent state — `src/components/SearchFilter.tsx`
- [ ] T073 [US4] [P] Implement keyword search in PostFeed: filter posts by title/excerpt match (case-insensitive), update results in real-time as user types — `src/components/PostFeed.tsx`
- [ ] T074 [US4] [P] Implement category filter in SearchFilter: dropdown of all categories, selecting filters feed to that category — `src/components/SearchFilter.tsx`
- [ ] T075 [US4] [P] Implement tag filter in SearchFilter: checkboxes for popular tags (or all tags from taxonomy.ts), OR logic (select multiple = show posts with ANY selected tag) — `src/components/SearchFilter.tsx`
- [ ] T076 [US4] [P] Add "No results" message: when filters active but no posts match, display "No posts found. Try adjusting your filters." with "Clear filters" button — `src/components/PostFeed.tsx`
- [ ] T077 [US4] [P] Add filter feedback: display active filters as tags/chips, show filter count, allow inline removal of individual filters — `src/components/SearchFilter.tsx`
- [ ] T078 [US4] Integrate SearchFilter into PostFeed: render above post list, handle state changes, update displayed posts on filter/search changes — `src/components/PostFeed.tsx`
- [ ] T079 [US4] Add URL query parameters (optional): persist filters in URL (?search=term&category=trends&tags=summer) for shareable filtered views — `src/pages/index.tsx`
- [ ] T080 [US4] Performance test search/filter: measure response time in browser devtools, ensure <200ms for filter updates (client-side should be instant) — browser testing
- [ ] T081 [US4] Test search/filter combinations: search + category, search + tag, multiple tags, etc. verify correct results — `__tests__/integration/pages.index.test.ts`

**Checkpoint**: Search and filtering fully functional with instant client-side results ✓

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Performance optimization, accessibility validation, SEO verification, build/deploy setup

**Tasks**:

- [ ] T082 Run Lighthouse audit on homepage: target Lighthouse score 90+ (mobile), 95+ (desktop) — `npm run build && npm run export`
- [ ] T083 [P] Run Lighthouse audit on post detail page: verify 90+/95+ scores, check Core Web Vitals — `npm run build && npm run export`
- [ ] T084 [P] Measure Core Web Vitals on homepage: FCP <1.5s, LCP <2.5s, CLS <0.1, verify with Lighthouse CI — performance testing
- [ ] T085 [P] Measure Core Web Vitals on post detail page: FCP <1.5s, LCP <2.5s, CLS <0.1 — performance testing
- [ ] T086 [P] Optimize bundle size: analyze JS bundle with webpack-bundle-analyzer, target <200KB (gzipped) — `npm install --save-dev webpack-bundle-analyzer`
- [ ] T087 [P] Optimize images: verify WebP primary format, JPEG fallback, srcset generation for 3+ sizes — `src/lib/images.ts`, public/posts/
- [ ] T088 [P] Inline critical CSS: identify critical path CSS, inline in <head>, defer non-critical styles — `src/pages/_document.tsx`
- [ ] T089 Test accessibility with axe DevTools: verify WCAG 2.1 AA compliance on all pages (color contrast, ARIA labels, semantic HTML, keyboard nav) — axe DevTools browser extension
- [ ] T090 [P] Validate semantic HTML: run accessibility validator on pages, verify article/header/section structure, heading hierarchy (no skipped levels), ARIA landmarks (main, nav, contentinfo) — `__tests__/integration/`
- [ ] T091 [P] Validate OpenGraph meta tags: test on Facebook Share Debugger, Twitter Card Validator, verify rich preview rendering — external tools
- [ ] T092 [P] Validate JSON-LD schema: test on Google Rich Results Test, verify NewsArticle schema indexed correctly — Google Search Console
- [ ] T093 [P] Test 404 handling: navigate to non-existent post (/blog/invalid-slug), verify 404 page displays with navigation options — `src/pages/404.tsx`
- [ ] T094 [P] Link validation: run link checker, verify zero broken internal links, zero dead author social links — npm link-checker or similar
- [ ] T095 Test build performance: verify `npm run build` completes in <2 minutes locally, `npm run export` in <5 minutes in CI — GitHub Actions or local timing
- [ ] T096 [P] Test static generation correctness: verify all 20 posts generate unique /blog/[slug].html files, verify isr revalidation works — output/ directory inspection
- [ ] T097 Configure Vercel/Netlify deployment: set up CI/CD pipeline, enable automatic deployments on main branch, set cache headers (1 year assets, 5 min HTML) — `vercel.json` or `netlify.toml`
- [ ] T098 [P] Set up environment variables: configure NEXT_PUBLIC_BLOG_TITLE, NEXT_PUBLIC_CDN_URL in deployment platform — deployment platform settings
- [ ] T099 [P] Test deployment on Vercel/Netlify: verify site builds and serves correctly, verify https, verify CDN edge caching works — live site testing
- [ ] T100 Create DEPLOYMENT.md: document build/deploy process, environment variables, post-deployment verification steps — `DEPLOYMENT.md`
- [ ] T101 Create CONTENT_GUIDE.md: document how to add new posts (Markdown format, frontmatter required fields, image naming), author/category management — `CONTENT_GUIDE.md`
- [ ] T102 Create SEO_CHECKLIST.md: document SEO best practices for blog (keywords, meta descriptions, internal links, social sharing), example post frontmatter — `SEO_CHECKLIST.md`
- [ ] T103 [P] Set up automated performance monitoring: configure Lighthouse CI in GitHub Actions to check every PR — `.github/workflows/lighthouse.yml`
- [ ] T104 [P] Set up automated link checking: add link validator to build pipeline to catch broken links early — build script or GitHub Actions
- [ ] T105 Final QA testing: end-to-end test all user stories on Chrome, Firefox, Safari, Edge; mobile and desktop viewports — manual QA checklist
- [ ] T106 Final performance audit: run full Lighthouse audit on 5+ pages, verify all Core Web Vitals targets met, document results — Lighthouse, WebPageTest
- [ ] T107 Final accessibility audit: full WCAG 2.1 AA validation using axe DevTools on 5+ pages, fix remaining issues — axe DevTools, accessibility checklist
- [ ] T108 Final SEO audit: verify all pages properly indexed, OpenGraph tags correct, schema.org markup valid, URL structure SEO-friendly — Google Search Console, structured data tools
- [ ] T109 Merge feature branch to main: create PR, verify all checks pass, merge to main — git/GitHub

**Checkpoint**: All user stories complete, fully optimized, accessible, deployed, documented ✓

---

## Dependencies & Parallelization

### Critical Path (Must Complete Sequentially)
1. **Phase 1** (Setup) → **Phase 2** (Foundational) → All user stories can begin in parallel

### Parallel Opportunities

**During Phase 3 (US1) & Phase 4 (US2)**:
- T025–T037 (PostCard, PostFeed, Homepage) can run in parallel with T038–T050 (PostDetail, Detail Page)
- T032–T036 (Filtering/Sorting) parallel with T043–T048 (Author Bio, Tags)

**During Phase 5 (US3) & Phase 6 (US5)**:
- T052–T059 (Social Share) can run in parallel with T061–T071 (Responsive Design)

**During Phase 8 (Polish)**:
- All performance, accessibility, SEO tasks marked with [P] can run in parallel
- T082–T093 (Audits) can run after Phase 7 complete
- T094–T109 (Validation, Deployment, QA) can run in parallel once Phase 7 complete

### User Story Completion Order (MVP Priority)
1. ✅ **US1 (P1)** - Browse Post Feed
2. ✅ **US2 (P1)** - Read Individual Post Details  
3. ✅ **US3 (P2)** - Share Posts (can ship with US1+US2, adds value)
4. ✅ **US5 (P2)** - Responsive Mobile (implement alongside US1+US2)
5. ✅ **US4 (P3)** - Search & Filter (nice-to-have, lower priority)

**Suggested MVP Scope**: Complete Phase 1 + Phase 2 + Phase 3 + Phase 4 + Phase 5 + Phase 6 = Fully functional static blog with social sharing and mobile responsiveness

---

## Progress Tracking

| Phase | Tasks | Status | 
|-------|-------|--------|
| Setup | T001–T009 (9) | ⏳ Not Started |
| Foundational | T010–T024 (15) | ⏳ Not Started |
| US1 - Feed | T025–T037 (13) | ⏳ Not Started |
| US2 - Detail | T038–T051 (14) | ⏳ Not Started |
| US3 - Social | T052–T060 (9) | ⏳ Not Started |
| US5 - Mobile | T061–T071 (11) | ⏳ Not Started |
| US4 - Search | T072–T081 (10) | ⏳ Not Started |
| Polish | T082–T109 (28) | ⏳ Not Started |
| **TOTAL** | **T001–T109 (109 tasks)** | ⏳ **0/109** |

---

## Quality Gates

✅ **Before Phase 3 Start**: 
- Phase 1 & Phase 2 complete
- All types.ts, lib/ utilities, sample content, global styles ready
- Test: `npm run build` succeeds, dev server starts

✅ **Before Phase 5 Start**:
- Phase 3 & Phase 4 complete
- Homepage displays feed, detail pages render
- Test: Navigate homepage → click post → view detail page flow works

✅ **Before Phase 7 Start**:
- Phase 5 & Phase 6 complete  
- Site responsive on mobile/tablet/desktop
- Test: View site at 320px, 768px, 1024px, 1440px — no horizontal scroll

✅ **Before Phase 8 Start**:
- Phase 7 complete
- All user stories implemented and tested
- Test: All 5 user story acceptance scenarios passing

✅ **Before Merge**:
- Lighthouse 90+/95+
- WCAG 2.1 AA compliant
- Zero broken links
- 0 console errors in production build
- All QA tests passing

---

**Ready for implementation!** Each task is specific, actionable, and includes exact file paths. Developers can pick any task from the same phase (if prerequisites met) and work in parallel.
