# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.4.9] - 2026-12-23

### Added
- Added localized 404 fallback page (`NotFoundPage.jsx`) wired to the catch-all `*` route with matching `en.json` and `ja.json` strings.
- Added pre-paint inline theme script in `index.html` to eliminate dark-mode FOUC on load.
- Added 11 Playwright UI/UX, dark mode, mobile, modal, routing, localized search, and SEO regression tests in `tests/ui-ux-regressions.spec.js` (43/43 tests passing).

### Changed
- Switched `Navbar` to always-on `sticky top-0 z-40` (removing the scroll jump) with `Escape`/route-change mobile menu close, ARIA attributes, and `scroll-mt-20` offsets across all 8 homepage sections.
- Updated `HomePage` direct hash-link navigation (`/#contact`, etc.) to use `behavior: 'instant'` so deep links land immediately on the target section.
- Moved shared blob/delay animations into `src/index.css` and removed all 5 Next.js-only `<style jsx>` blocks (zero React DOM console warnings).
- Extracted `CertificateCard` outside `Certifications`, derived `Hero` CV version state without `useEffect`, hardened `useVisitorStats` timeout cleanup and response guards, and added Node globals override in `eslint.config.js` (0 errors, 0 warnings).
- Updated `PortfolioPage` and `ResearchPage` search filters to match both English and localized Japanese strings.
- Updated stale assertions in `tests/routing.spec.js` and `tests/seo.spec.js`, and synchronized root `README.md`, `srs-folio-react/README.md`, `docs/VERSION.md`, and `docs/CHANGELOG.md` for `v3.4.9`.

### Fixed
- Fixed dark-mode styling and contrast across `LanguageSwitcher` (also removed duplicate `id`), `SocialLinks`, `Skills` (live-updating unfilled bars + dark-safe accent colors), `Research`, `Contact`, `Footer`, `ExperiencePage` (restored blue left accent border), `CertificationsPage`, `ResearchPage`, and `Hero` bottom fade; wrapped `ThemeContext` `localStorage` calls in `try/catch`.
- Fixed mobile UX: constrained Hero Resume/CV dropdown width for 320px–360px screens, lowered `Skills` `IntersectionObserver` threshold to `0.05`, and kept certificate/publication link labels visible on mobile.
- Fixed `BookCard` lightbox stacking under the sticky navbar by rendering via `createPortal(..., document.body)` at `z-[60]`, added body scroll lock, backdrop-click close, and dialog ARIA attributes.
- Fixed `CommandPalette` keyboard/safety edge cases: guarded `ArrowUp`/`ArrowDown` with 0 results, scrolled active item into view, switched `Ctrl+K`/`Cmd+K` listener to `document` (case-insensitive), added clipboard fallback + `useEffect` reset, and added `noopener,noreferrer` to `window.open`.
- Fixed swapped publication IDs in `Research.jsx` (`id: 2` BSMDD, `id: 3` Elsevier), fixed EDA typo/URL encoding, removed duplicate GitHub links on BharaDibo and Fullmetal Alchemist Redemption, removed `target="_blank"` on `mailto:`, and pointed default `og:image` in `SEO.jsx` to an existing cover image (HTTP 200 across all routes).

## [3.4.8] - 2026-12-23

### Changed
- Bumped the patch version from `3.4.7` to `3.4.8` in `package.json` and `package-lock.json`.
- Synchronized `docs/VERSION.md`, `docs/CHANGELOG.md`, root `README.md`, and `srs-folio-react/README.md` with the complete `v3.4.4`–`v3.4.8` release history and current version references.

## [3.4.7] - 2026-12-23

### Added
- Added **Oscorp Logistics: Warehouse Operations Simulator & Digital Twin** (`v1.3.0`) as flagship Project #1 (`id: 14`) across `Portfolio.jsx`, `PortfolioPage.jsx`, `en.json`, `ja.json`, `CommandPalette.jsx`, and `index.html`.
- Added the `Logistics & Systems` (`物流・システム設計`) portfolio category filter and bilingual project copy.
- Added a 2× HiDPI live Control Tower screenshot at `public/images/portfolio/logistics/oscorp_logistics.png`.
- Added a Command Palette quick-launch action opening `https://oscorp-logistics.vercel.app`.

### Changed
- Featured Oscorp Logistics #1 under Selected Engineering Projects across all four ATS CVs/Resumes (`SR_Sujon_CV`, `SR_Sujon_Resume`, `SR_Sujon_CV_JP`, `SR_Sujon_CV_ME`), regenerated all four A4 PDFs, and synced legacy HTML/PDF copies.
- Updated root `README.md` and `srs-folio-react/README.md` with updated project stats, Multi-Region ATS CV suite, Oscorp Logistics showcase, duplicate Quick Start fix, and `develop` branch alignment.

## [3.4.6] - 2026-12-10

### Added
- Added ATS-friendly Japanese CV / 職務経歴書 (`SR_Sujon_CV_JP.html/pdf`) with Noto Sans JP typography and unified 4-tab switcher across all CV HTML pages.
- Integrated Japanese CV selection into `Hero.jsx` (auto-selected on Japanese locale), `CommandPalette.jsx`, `Contact.jsx`, `en.json`, `ja.json`, and `sitemap.xml`.

### Changed
- Overhauled Global ATS CV (`SR_Sujon_CV.html/pdf`) and 1-page ATS Resume (`SR_Sujon_Resume.html/pdf`) for Mid-Level Software Engineer roles in Logistics (WMS) & IT, with clean short-name bio hyperlinks, single-line header alignment, separated certification bullets, Tokyo work-authorized location, and qualitative interview-ready impact phrasing across all four CVs.
- Updated `About Me`, 2-line `Hero` subtitle, `Skills` grid (added Kubernetes, C# / .NET, Next.js, LangChain & RAG; upgraded Docker), `Experience`, `Education`, `Contact`, and `index.html` SEO/JSON-LD metadata across EN/JA.

### Fixed
- Fixed `CommandPalette.jsx` email copy (`sr.sujon.cyb@gmail.com`) and stale `Contact.jsx` CV download link.

## [3.4.5] - 2026-12-08

### Added
- Added dedicated Middle East ATS-friendly CV (`SR_Sujon_CV_ME.html/pdf`).
- Added Global / Middle East CV version selector in Hero CV menu and `CommandPalette.jsx`.

### Changed
- Converted `SR_Sujon_Resume` and `SR_Sujon_CV` to single-column ATS-friendly layouts with a unified sticky webview toolbar.
- Updated `index.html`, `sitemap.xml`, and CV/Resume HTML SEO metadata.

## [3.4.4] - 2026-12-06

### Changed
- Polished CV presentation sections and aligned Hero action buttons.

## [3.4.3] - 2026-12-02

### Added
- Added WorldQuant University's Applied Data Science Lab as an eight-project certificate program alongside Foundations of Financial Engineering.
- Added newest-first certification ordering using recorded achievement dates.
- Updated the one-page resume to list Applied Data Science Lab under Certifications & Awards.

### Changed
- Updated English and Japanese certification metadata, descriptions, and search keywords to reflect the new program classification and curriculum.
- Bumped the patch version to 3.4.3.

## [3.4.2] - 2026-10-18

### Added
- **Single-Page Executive Resume (`SR_Sujon_Resume.pdf` & `.html`)**:
  - Rebuilt a strictly fitted single-page A4 resume balancing full-stack engineering impact, AI research credentials, and distributed systems leadership.
  - Implemented crisp inline SVG micro-icons across contact and professional links.
  - Added editorial publisher and conference badges for all publications (`[BOOK]`, `[IEEE XPLORE]`, `[ELSEVIER]`, `[MENDELEY DATA]`).
  - Added category badges for projects (`[LIVE SITE ↗]`, `[GITHUB ↗]`, `[KAGGLE ↗]`).
  - Integrated active hyperlinks across all project showcases (*Japan Bangladesh Advisory*, *LlamaChirp*, *Stock Price Prediction*), freelance platforms (*Takaramichi*, *Chatter AI*), publications, and verified competitive programming & research profiles.
- **Hero Resume Dropdown Menu**:
  - Replaced the single "Download CV" action in `Hero.jsx` with an interactive, accessible dropdown menu featuring both the **1-Page Resume (PDF)** (primary) and the **Full Academic CV (PDF)**.
  - Added click-outside dismissal and keyboard navigation support.
- **Command Palette & Localization Integration**:
  - Added distinct actions for 1-Page Resume and Full CV to the Command Palette (`Ctrl+K` / `⌘K`).
  - Added bilingual translations in `en.json` and `ja.json`.

### Changed
- **Resume Layout & Typography Architecture**:
  - Implemented clean two-column hierarchy separated by a subtle vertical border divider.
  - Set natural top-aligned vertical rhythm ensuring strict 1-page fit (`PDF Page Count: 1`) without vertical stretching.

## [3.4.1] - 2026-10-13

### Added
- **10-Page High-Resolution Book Preview**:
  - Added public preview pages for *"Architecting for Scale & Chaos"* (Cover, Scope & Roadmap p. xxi, Latency Ladder p. 36, Caching Funnel p. 61, Blast Radius p. 110, Incident Post-Mortem p. 138, Distributed Locks p. 173, LLM Inference Gateway p. 227, Production Readiness Playbook p. 272, and Back Cover).
  - Built interactive 10-page thumbnail strip and numbered quick-navigation rail.
- **Interactive Lightbox Zoom & High-DPI Reader**:
  - Added zoom-in and zoom-out toolbar buttons (1.0x to 2.5x in +0.25x increments) and zoom percentage indicator with quick reset.
  - Double-click to toggle zoom (1.0x ↔ 1.6x) with smart `cursor-zoom-in` / `cursor-zoom-out` cues.
  - Natural top-to-bottom scrollable viewport (`transformOrigin: 'top center'`) for reading detailed blueprints and tables.
  - Keyboard shortcuts: `+`/`=` (zoom in), `-` (zoom out), `0` (reset), `←`/`→` (page navigation), `Escape` (close).
  - Automatic zoom reset when navigating between pages.

### Changed
- **Action Button Layout**:
  - Restored original clean, symmetrical 2-button layout in `BookCard` (`Get on Gumroad` + `Explore 5-Part Journey`).
  - Enlarged preview modal viewport to `max-w-6xl` and `max-h-[75vh]` for immediate legibility.
- **Image Asset Paths**:
  - Synchronized and organized all book preview images and cover assets under `public/images/publications/books/arch_scale_chaos/`.
  - Updated image references in `BookCard.jsx`, `Research.jsx`, `ResearchPage.jsx`, `index.html`, and `sitemap.xml`.

## [3.4.0] - 2026-10-11

### Added
- **"Architecting for Scale & Chaos" Book Launch**:
  - Published and spotlighted author Saidur Rahman Sujon's handbook on distributed systems resilience, fault tolerance, and chaos engineering (*"Architecting for Scale & Chaos"*).
  - Created interactive `BookCard` showcase component featuring:
    - **Interactive Cover Switcher:** Smooth preview toggle between front cover and back cover.
    - **Lightbox Modal:** Full-screen inspection modal for crystal-clear artwork and back cover scenario text.
    - **Key Metrics Grid:** Highlighting 16 in-depth chapters, 93 custom visual diagrams, 56 production incident post-mortems, and production-ready ADRs & readiness scorecards.
    - **Gumroad Direct Buy Integration:** Styled Pay-What-You-Want button linking directly to Gumroad.
    - **5-Part Architectural Journey:** Collapsible syllabus covering Think, Scale, Survive Failure, Apply End-to-End, and Operate with target audience personas.
- **Dedicated Publications & Book Navigation**:
  - Featured as #1 spotlight publication on the homepage (`/`) and in the dedicated catalog (`/research`).
  - Added "Books & Handbooks" filter and keyword search functionality on `/research`.
  - Added hero announcement pill banner linking to `#research`.
  - Added quick-access action in Command Palette (`Ctrl+K` / `⌘K`).
- **Comprehensive Search Engine Optimization (SEO)**:
  - Injected `Schema.org/Book`, `Schema.org/Person`, and `Schema.org/BreadcrumbList` JSON-LD structured data for Google Search rich cards and knowledge graph indexing.
  - Created `public/sitemap.xml` with Google Image Sitemap extensions for book covers.
  - Created `public/robots.txt` crawler configuration.
  - Open Graph (`og:type="book"`) and Twitter Card (`summary_large_image`) social sharing tags.
- **Bilingual Localization**:
  - Full English (`en.json`) and Japanese (`ja.json`) translations for all book contents, syllabus roadmap, and SEO metadata.

## [3.3.2] - 2026-08-15

### Added
- **WorldQuant University Graduate Credential**:
  - Added WorldQuant University's **Foundations of Financial Engineering** (8 Graduate Credits) under a new **Graduate Credentials** category.
  - Detailed curriculum breakdown covering **MScFE 560 (Financial Markets — 4 credits)** (credit risk, securitization, rates/derivatives, market structure, liquidity risk) and **MScFE 600 (Financial Data — 4 credits)** (FIX/PTP architecture, yield curves, SVD/PCA, Expected Shortfall, FinBERT NLP, geospatial data, HMM & GARCH modeling with Python/Jupyter).
  - Integrated official WQU logo emblem and linked official graduate credential PDF (`FoundationsofFinancialEngineering20260814-21-g6cn7h.pdf`).
  - Implemented dual-view description architecture: concise card summary for landing page and full detailed syllabus on dedicated `/certifications` page.
  - Added **"Learn More"** direct anchor link (`/certifications#cert-9`) with smooth scrolling.
  - Enhanced homepage brand logo container sizing for single rectangular logos.
  - Full English (`en.json`) and Japanese (`ja.json`) i18n localization.

## [3.3.1] - 2026-08-11

### Added
- **Dark Mode System**:
  - `ThemeContext` & `ThemeToggle` component supporting light/dark theme switching with persistent `localStorage` state.
  - High-contrast dark styling across all 11 homepage sections and 4 subpages (`/portfolio`, `/experience`, `/certifications`, `/research`).
  - White-background logo containers for transparent institute & company badges in dark mode.
- **Spotlight Command Palette (`Ctrl+K` / `Cmd+K`)**:
  - Keyboard shortcut & search button to launch global command palette for fast site search, section navigation, language selection, and theme controls.
- **Dual-Pillar Opportunity Hub**:
  - Redesigned Contact section into balanced Industry (full-stack CV download) and Academic (IEEE research publications) callout cards.
- **Expandable Portfolio Cards**:
  - Added smooth Framer Motion `Read More ▼` / `Show Less ▲` layout animation on project cards.
- **Experience Company Logos & Content Updates**:
  - Integrated official company/institute logo badges across experience cards.
  - Refined **The Sparks Foundation (GRIP)** entry with accurate Singapore non-profit details, data science responsibilities, and Power BI visualization achievements.
- **Visual Effects**:
  - Updated profile picture to `srs_portfolio_pl_1.jpeg` with soft 3D elevation shadow in Light Mode and ambient blue/purple glowing aura in Dark Mode.

## [3.2.1] - 2026-06-03

### Added
- **Fallback Geolocation APIs**: Multi-API cascading system to prevent "Unknown" countries
  - Primary: ipapi.co (1K requests/day)
  - Fallback 1: ip-api.com (unlimited for non-commercial)
  - Fallback 2: ipwhois.io (10K requests/month)
  - Automatic failover when one API is rate-limited or unavailable
- **Debug Endpoint**: `/api/debug-visitor` for troubleshooting IP detection and geolocation
  - Tests all three geolocation APIs simultaneously
  - Shows detected IP address and headers
  - Identifies private/local IPs
  - Provides diagnostic messages
- **Environment Validation**: API endpoints now validate Redis credentials before initialization
  - Prevents crashes from undefined environment variables
  - Returns helpful error messages when credentials are missing
  - Improved error handling in serverless functions

### Changed
- **Documentation Consolidation**:
  - Merged `TROUBLESHOOTING_VISITOR_TRACKING.md` into `VISITOR_TRACKING_SETUP.md`
  - Merged `QUICK_VERSION_GUIDE.md` into `VERSION.md`
  - Single comprehensive guide for each topic
  - Updated documentation index in `docs/README.md`
- **Enhanced Logging**: Added detailed console logs in API routes for debugging
  - IP detection logging
  - Geolocation API response tracking
  - Redis operation logging
- **Improved Error Handling**: Better error messages in visitor tracking APIs
  - Clear indication of which service failed
  - Fallback service selection logged

### Fixed
- **Critical**: Fixed API crash when Redis credentials are undefined
  - Moved Redis client initialization from module level to inside handler
  - Added validation checks before creating Redis client
  - Prevents 500 FUNCTION_INVOCATION_FAILED errors
- **429 Rate Limit**: Resolved "Unknown" country issue caused by ipapi.co rate limiting
  - Automatic failover to alternative geolocation services
  - No more "Unknown" countries during high traffic or testing
- **Environment Variables**: Fixed missing credential detection in Vercel deployments
  - Added test endpoint for environment variable verification
  - Clear error messages guide users to configure variables

### Documentation
- Updated `VISITOR_TRACKING_SETUP.md` with 8-step detailed troubleshooting guide
- Added fallback API information to all relevant documentation
- Updated `VERSION.md` with quick reference at the top
- Enhanced troubleshooting steps with common solutions
- Added diagnostic command examples
- Included environment-specific behavior tables (dev/preview/production)

### Technical
- Redis client now initialized per-request instead of module-level
- Environment variable validation added to all API endpoints
- Improved error response structure for easier debugging
- Added IP header inspection for better geolocation accuracy

## [3.2.0] - 2026-06-03

### Added
- **Visitor Tracking System**: Real-time visitor analytics by country
  - Serverless API routes: `/api/track-visitor` and `/api/get-visitor-stats`
  - Upstash Redis integration for data storage
  - IP geolocation using ipapi.co (1K requests/day free tier)
  - Top 10 countries displayed in footer with country flags
  - Total visitor count display
  - Rate limiting: 30 minutes per IP address
  - Privacy-friendly: Only stores country, not IP addresses
- **Custom React Hook**: `useVisitorStats()` with automatic dev/prod detection
  - Mock data for local development (7 countries, 42 visitors)
  - Production mode calls real API endpoints
  - Automatic mode detection via `import.meta.env.DEV`
- **Country Data Utilities**: 
  - Country code mapping (50+ countries)
  - Flag display using flagcdn.com CDN
  - Number formatting utilities
- **Environment Variables**: 
  - Comprehensive `.env` template with 10+ categories
  - Support for analytics, auth, databases, email, storage, AI services
  - Server-side and client-side variable handling
- **New Documentation**:
  - `VISITOR_TRACKING_SETUP.md` - Complete setup guide
  - `ENV_VARIABLES_GUIDE.md` - Environment variables reference
  - `LOCAL_DEVELOPMENT.md` - Development modes guide
- **Footer Enhancements**:
  - Visitor statistics section with responsive grid (1-5 columns)
  - Country flags with fallback for unknown countries
  - Loading animation for visitor stats
  - Graceful error handling

### Dependencies
- Added `@upstash/redis` v1.34.3 - Serverless Redis client
- Added `country-flag-icons` v1.5.15 - SVG country flag library

### Technical
- Vercel Serverless Functions for API routes
- Redis sorted sets (ZINCRBY) for efficient counting
- CORS headers configured for API endpoints
- Mock data pattern for development UX

## [2.1.1] - 2026-05-28

### Changed
- Updated branding from "SRS Folio" to "SR Sujon"
- Improved navbar with vertical border separator between logo and links
- Enhanced footer hover effects speed (2x faster)
- Updated location to "Tokyo, Japan" only
- Added version display in footer

### Fixed
- Footer social icons hover animation speed
- Contact section location display

## [1.0.0] - 2026-05-28

### Added
- Initial production release
- Complete portfolio website with modern React architecture
- Hero section with dynamic typing animation
- About section with professional introduction
- Skills section with animated progress bars
- Education section showcasing academic qualifications
- Portfolio section with project filtering and modal views
- Experience section with timeline layout
- Certifications section with credential showcase
- Research section for publications and academic work
- Contact section with functional form (Formspree integration)
- Footer with social media links and version display
- Responsive design optimized for all screen sizes
- Active section highlighting in navigation bar
- Smooth scroll animations using Framer Motion
- SEO meta tags for better search engine visibility
- Vercel deployment configuration
- Custom domain setup (sr-sujon.com)

### Technical Stack
- React 19.2.6
- Vite 8.0.14
- Tailwind CSS 3.4.17
- Framer Motion 12.40.0
- React Type Animation 3.2.0

### Performance
- Code splitting for optimized bundle sizes
- Lazy loading for images
- Gzip compression enabled
- Lighthouse score: 90+ (Performance, Accessibility, Best Practices, SEO)

### Infrastructure
- Deployed on Vercel
- Automatic deployments on Git push
- Custom domain with SSL
- CDN optimization

---

## How to Update This Changelog

When releasing a new version, add a new section with:
- Version number and date
- Changes grouped by type (Added, Changed, Deprecated, Removed, Fixed, Security)
- Brief description of each change

### Example for Future Releases:

```markdown
## [1.1.0] - YYYY-MM-DD

### Added
- New feature X
- New component Y

### Changed
- Updated component Z styling
- Improved performance of feature A

### Fixed
- Bug fix for issue #123
- Resolved navigation scroll issue
```

---

## Version Management Commands

To bump the version number:

```bash
# Patch version (1.0.0 → 1.0.1) - Bug fixes
npm run version:patch

# Minor version (1.0.0 → 1.1.0) - New features
npm run version:minor

# Major version (1.0.0 → 2.0.0) - Breaking changes
npm run version:major
```

After bumping version:
1. Update this CHANGELOG.md with the changes
2. Commit the changes
3. Create a Git tag: `git tag -a v1.x.x -m "Release v1.x.x"`
4. Push with tags: `git push origin --tags`
5. Create a GitHub Release with the changelog content
