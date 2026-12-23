# SRS Folio - React Portfolio Website

A modern, scalable portfolio website built with React 19, featuring a **Featured + Archive Pattern** architecture for optimal SEO and user experience. Live at [sr-sujon.com](https://sr-sujon.com)

> **📂 Project Location**: The React application is in the [`srs-folio-react/`](./srs-folio-react) directory

## 🌐 Live Site

**Visit**: [https://sr-sujon.com](https://sr-sujon.com)

## 🏗️ Architecture Overview

This portfolio implements a **Featured + Archive Pattern** with dedicated pages for better SEO and scalability:

- **Landing Page** (`/`) - Showcases best/featured items from each section
- **Dedicated Pages** - Full content with filtering, search, and pagination
  - `/portfolio` - All 14 projects with category filtering (including Logistics & Systems)
  - `/experience` - Complete work history timeline
  - `/certifications` - All credentials with category filtering
  - `/research` - Publications with type filtering
  - `*` - Localized 404 fallback page (`NotFoundPage`) with Back to Home navigation

### Key Architecture Benefits
✅ **Scalable**: Easy to add new items without cluttering the homepage  
✅ **SEO Optimized**: Unique meta tags, Open Graph, and Twitter Cards per page  
✅ **User Experience**: Featured items on landing, full details on dedicated pages  
✅ **Performance**: Code splitting with React Router for faster initial load  

## ✨ Features

### Core Features
- **Featured Mode Pattern**: Components accept `featured={true}` prop to limit displayed items
- **Multi-Language Support (i18n)**: Full English 🇺🇸 and Japanese 🇯🇵 localization with Navbar flag switcher
- **Client-Side Routing**: Seamless navigation with React Router DOM 7.16
- **Hybrid Navigation**: Hash-based section links + route-based page navigation
- **Dynamic SEO**: Meta tags update per route with unique titles/descriptions
- **Visitor Analytics**: Real-time visitor tracking by country with serverless backend
- **Smooth Animations**: Framer Motion for scroll effects and transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS utilities
- **Form Integration**: Contact form with Formspree backend
- **Scroll-to-Top**: Animated rocket button for easy navigation

### Advanced Features
- **Multi-Region ATS CV & Resume Suite**: 1-Page ATS Resume, Global ATS CV, Japanese 職務経歴書 (`SR_Sujon_CV_JP`), and Middle East ATS CV with unified webview toolbar and print-ready PDFs
- **Spotlight Command Palette (`Ctrl+K` / `Cmd+K`)**: Keyboard-driven navigation, CV downloads, theme/language toggle, and quick launch to *Oscorp Logistics* and *Architecting for Scale & Chaos*
- **Flagship Showcase — *Oscorp Logistics***: Featured #1 interactive Warehouse Operations Simulator & Fulfillment Digital Twin (`Logistics & Systems` category) with live demo and GitHub links
- **Dark & Light Mode (No-FOUC)**: Pre-paint inline theme script in `index.html`, safe `localStorage` fallback in `ThemeContext`, and consistent dark-mode contrast across all sections and subpages (including `LanguageSwitcher`, `SocialLinks`, and live-updating `Skills` bars)
- **Polished Mobile & Modal UX**: Always-sticky navbar with zero scroll jump and `scroll-mt-20` anchor offsets, viewport-safe Resume/CV dropdown, visible mobile link labels on certifications/publications, portal-rendered `BookCard` lightbox with body scroll lock & backdrop close, and keyboard-hardened `CommandPalette`
- **Localized Search & Routing Reliability**: English & Japanese search on Portfolio, Certifications, and Research pages; instant direct hash-link scrolling (`/#section`); 404 fallback route; and valid default `og:image` across all routes
- **Internationalization (i18n)**: `LanguageContext` provider with `localStorage` persistence, fallback string resolution, and localized inner content across all 11 sections
- **Visitor Tracking**: Serverless analytics with country detection and top 10 display in footer
- **Search & Filter**: Real-time filtering on Portfolio, Certifications, Research pages
- **Category Filters**: Multi-category support with active state indicators
- **Timeline Layout**: Professional experience with company logos and badges
- **Certification Gallery**: Grid layout grouped into Programs & Specializations (including both WorldQuant University credentials), professional exams, training, and online courses; latest-first ordering uses available achievement dates
- **Publication Cards**: Research papers (MonBarta ICSECS 2025, BSMDD, ELSEVIER) with ResearchGate, IEEE Xplore, Presenter Certificates, Slides, and DOI links
- **Intersection Observer**: Navbar active state based on visible sections
- **TypeScript-Ready**: Modern tooling with Vite 8 and ESLint

## 🚀 Tech Stack

### Frontend
- **[React 19.2.6](https://react.dev/)** - Latest UI library with concurrent features
- **[React Router DOM 7.16.0](https://reactrouter.com/)** - Client-side routing
- **[Vite 8.0.14](https://vite.dev/)** - Next-gen build tool with HMR
- **[Tailwind CSS 3.4.17](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion 12.40.0](https://www.framer.com/motion/)** - Production-ready animation library
- **[React Icons 5.5.0](https://react-icons.github.io/react-icons/)** - Icon library (Font Awesome, Simple Icons)
- **[React Type Animation 3.3.0](https://www.npmjs.com/package/react-type-animation)** - Typing effect
- **[Country Flag Icons](https://www.npmjs.com/package/country-flag-icons)** - SVG country flags

### Backend & Infrastructure
- **[Upstash Redis](https://upstash.com/)** - Serverless Redis for visitor tracking (10K commands/day free)
- **[Vercel Serverless Functions](https://vercel.com/docs/functions)** - API routes for analytics
- **[ipapi.co](https://ipapi.co/)** - IP geolocation service (1K requests/day free)

### Testing & Quality
- **[Playwright 1.60.0](https://playwright.dev/)** - End-to-end testing framework
- **43 Tests**: 100% passing rate covering routing, SEO, filtering, UI/UX, dark mode, mobile layout, and regressions
- **Test Suites**:
  - Homepage Tests (4 tests)
  - Routing & Navigation (8 tests)
  - Dedicated Pages (15 tests)
  - SEO Meta Tags (5 tests)
  - UI/UX, Dark Mode, Mobile & Regressions (11 tests)

### DevOps & Tools
- **[ESLint 10.3.0](https://eslint.org/)** - Code linting (0 errors, 0 warnings; includes Node globals override for `api/` & `playwright.config.js`)
- **[PostCSS](https://postcss.org/)** - CSS processing with Tailwind
- **Git** - Version control on branch `develop`

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Quick Start

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SR-Sujon/srs-folio.git
   cd srs-folio
   ```

2. **Navigate to the React project**:
   ```bash
   cd srs-folio-react
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser

5. **Run tests**:
   ```bash
   npm test
   ```

6. **Build for production**:
   ```bash
   npm run build
   ```

7. **Preview production build**:
   ```bash
   npm run preview
   ```
   Opens at [http://localhost:4173](http://localhost:4173)

## 📝 Available Scripts

Navigate to `srs-folio-react/` and run:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at http://localhost:5173 |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview production build at http://localhost:4173 |
| `npm test` | Run Playwright tests (43 tests) |
| `npm run test:ui` | Open Playwright UI for interactive testing |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:report` | Open HTML test report |
| `npm run lint` | Run ESLint on source files |

## 🧪 Testing

**43 comprehensive tests** using **Playwright** with **100% pass rate** and zero console/React DOM errors:

### Test Suites
- ✅ **Homepage Tests (4)**: Load, sections, featured items, View All buttons
- ✅ **Routing Tests (8)**: Navigation, back button, logo, browser history
- ✅ **Dedicated Pages Tests (15)**: Functionality, filtering, search across all pages
- ✅ **SEO Tests (5)**: Unique meta tags and Open Graph images per page
- ✅ **UI/UX, Dark Mode, Mobile & Regression Tests (11)**: Zero console errors, sticky navbar & mobile Escape close, no-FOUC dark mode & live Skills bars, `360x740` mobile bounds & link labels, `BookCard` lightbox portal/scroll-lock/backdrop close, `CommandPalette` keyboard safety, 404 fallback, direct `/#contact` hash scroll, Japanese search, HTTP 200 `og:image`, and `mailto:` target check (`tests/ui-ux-regressions.spec.js`)

```bash
cd srs-folio-react
npm test              # Run all tests
npm run test:ui       # Open Playwright UI
npm run test:headed   # Run with browser visible
npm run test:report   # View HTML report
```

## 🎯 Features Checklist

### ✅ Core Features
- [x] React 19 + Vite 8 setup with Tailwind CSS
- [x] Multi-Language Support (English 🇺🇸 & Japanese 🇯🇵)
- [x] Flag-based Language Switcher Dropdown in Navbar
- [x] Responsive Navbar with mobile menu
- [x] Hero section with typing animation
- [x] About section with skills grid
- [x] Skills section with technology icons
- [x] Education timeline
- [x] Portfolio with project cards
- [x] Work experience timeline
- [x] Certifications gallery
- [x] Research publications
- [x] Contact form with Formspree
- [x] Footer with social links
- [x] Scroll-to-top rocket button
- [x] Real-time visitor tracking by country
- [x] Visitor statistics display in footer

### ✅ Advanced Features
- [x] React Router DOM integration (5 routes)
- [x] Featured + Archive Pattern architecture
- [x] Dedicated pages for Portfolio/Experience/Certifications/Research
- [x] Hybrid navigation (hash + route based)
- [x] Dynamic SEO with meta tags per page
- [x] Search & filter functionality
- [x] Category filtering on multiple pages
- [x] Smooth animations with Framer Motion
- [x] Intersection Observer for active sections
- [x] "View All" buttons with navigation
- [x] "Present" badge for current job

### ✅ Testing & Quality
- [x] Playwright E2E testing setup
- [x] 43 comprehensive tests (100% passing)
- [x] UI/UX, dark mode (no-FOUC), mobile, accessibility & regression test suite
- [x] Zero ESLint errors/warnings and zero React DOM console warnings
- [x] Homepage functionality tests
- [x] Routing and navigation tests
- [x] Dedicated page functionality tests
- [x] SEO meta tag validation tests
- [x] ESLint configuration
- [x] HTML test reports with screenshots

## 📊 Project Stats

- **Version**: 3.4.8
- **Supported Languages**: 2 (English 🇺🇸 & Japanese 🇯🇵 with Navbar switcher)
- **Total Components**: 15+
- **Total Pages**: 6 (1 landing + 4 dedicated + 404 fallback)
- **Projects Showcased**: 14 (featuring *Oscorp Logistics* Warehouse Digital Twin)
- **Work Experience**: 4 positions
- **Certifications**: 10 credentials
- **Publications & Authorship**: 4 (Book, IEEE Xplore, Elsevier, Mendeley Dataset)
- **Test Coverage**: 43 tests (100% passing)
- **Dependencies**: 221 packages, 0 vulnerabilities

## 🛠️ Recent UI/UX & Stability Updates

- **Navbar & Anchor Scrolling**: Changed navbar to always-on `sticky top-0 z-40` (no scroll jump), added Escape/route-change close and ARIA attributes, added `scroll-mt-20` to homepage sections, and enabled instant direct hash-link scrolling (`/#contact`).
- **Dark Mode & Contrast**: Added pre-paint inline theme script in `index.html`, safe `localStorage` handling in `ThemeContext`, dark-mode styling for `LanguageSwitcher`, `SocialLinks`, `Research`, `Contact`, `ExperiencePage`, `CertificationsPage`, and `ResearchPage`, plus live-updating unfilled bars and dark-safe colors in `Skills`.
- **Mobile & Modal Polish**: Viewport-constrained Hero Resume/CV dropdown, visible mobile link labels on certifications/publications, portal-rendered `BookCard` lightbox with scroll lock & backdrop close, and hardened `CommandPalette` keyboard/clipboard handling.
- **Routing, Data, Search & SEO**: Added localized 404 fallback page (`NotFoundPage`), enabled English/Japanese search on Portfolio and Research pages, aligned swapped publication IDs in `Research.jsx`, fixed EDA URL encoding/typo, removed duplicate GitHub links, removed `target="_blank"` on `mailto:`, and fixed default `og:image` to an existing asset.
- **Code Quality & ESLint**: Consolidated keyframe/delay animations in `src/index.css` (removing all 5 `<style jsx>` blocks), extracted `CertificateCard`, hardened `useVisitorStats`, fixed `Hero` derived CV state, added Node globals override in `eslint.config.js`, updated stale test assertions, and added 11 regression tests in `tests/ui-ux-regressions.spec.js`.

## 📚 Documentation

Additional documentation is available in [`srs-folio-react/docs/`](./srs-folio-react/docs/):

- **[VISITOR_TRACKING_SETUP.md](./srs-folio-react/docs/VISITOR_TRACKING_SETUP.md)** - Complete visitor tracking setup guide
- **[ENV_VARIABLES_GUIDE.md](./srs-folio-react/docs/ENV_VARIABLES_GUIDE.md)** - Environment variables reference
- **[LOCAL_DEVELOPMENT.md](./srs-folio-react/docs/LOCAL_DEVELOPMENT.md)** - Local development guide (mock vs real data)
- **[PRE-DEPLOYMENT-CHECKLIST.md](./srs-folio-react/docs/PRE-DEPLOYMENT-CHECKLIST.md)** - Pre-deployment verification checklist
- **[DEPLOYMENT.md](./srs-folio-react/docs/DEPLOYMENT.md)** - Deployment guide and instructions
- **[QUICKSTART.md](./srs-folio-react/docs/QUICKSTART.md)** - Quick start guide for developers
- **[IMPLEMENTATION_SUMMARY.md](./srs-folio-react/docs/IMPLEMENTATION_SUMMARY.md)** - Implementation details and technical summary
- **[CHANGELOG.md](./srs-folio-react/docs/CHANGELOG.md)** - Version history and change log
- **[VERSION.md](./srs-folio-react/docs/VERSION.md)** - Version information
- **[QUICK_VERSION_GUIDE.md](./srs-folio-react/docs/QUICK_VERSION_GUIDE.md)** - Quick version reference guide

For complete technical documentation, see [`srs-folio-react/README.md`](./srs-folio-react/README.md)

## 🚀 Deployment

This project is deployed on **Vercel** with automatic deployments.

### Quick Deploy to Vercel:
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project" → Import your repository
4. Set **Root Directory** to `srs-folio-react`
5. Add environment variables:
   - `UPSTASH_REDIS_REST_URL` (from Upstash console)
   - `UPSTASH_REDIS_REST_TOKEN` (from Upstash console)
6. Click "Deploy"

📖 For detailed deployment instructions and visitor tracking setup, see:
- [DEPLOYMENT.md](./srs-folio-react/docs/DEPLOYMENT.md)
- [VISITOR_TRACKING_SETUP.md](./srs-folio-react/docs/VISITOR_TRACKING_SETUP.md)

## 🔗 Links

- **Live Site**: [sr-sujon.com](https://sr-sujon.com)
- **Repository**: [SR-Sujon/srs-folio](https://github.com/SR-Sujon/srs-folio)
- **Branch**: `develop`
- **React**: [react.dev](https://react.dev/)
- **Vite**: [vite.dev](https://vite.dev/)
- **Tailwind CSS**: [tailwindcss.com](https://tailwindcss.com/)
- **Playwright**: [playwright.dev](https://playwright.dev/)

## 👤 Author

**Saidur Rahman Sujon (SR Sujon)**
- Portfolio: [sr-sujon.com](https://sr-sujon.com)
- GitHub: [@SR-Sujon](https://github.com/SR-Sujon)
- LinkedIn: [SR Sujon](https://linkedin.com/in/sr-sujon)

## 📄 License

This project is licensed under the terms specified in [LICENSE-free.txt](./LICENSE-free.txt).

---

**Built with ❤️ using React, Vite, and Tailwind CSS**





