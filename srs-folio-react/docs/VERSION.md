# 🎯 Version Management Guide

## 🚀 Quick Reference

### Version Display
- **Footer**: Shows "v3.4.9" at the bottom of your site
- **Auto-updated**: Pulls from package.json automatically

### Quick Commands
```bash
npm run version:patch   # Bug fixes: 3.2.0 → 3.2.1
npm run version:minor   # New features: 3.2.0 → 3.3.0
npm run version:major   # Breaking changes: 3.2.0 → 4.0.0
```

### Version Types

| Type | When to Use | Example |
|------|-------------|---------|
| **Patch** | Bug fixes, typos, small tweaks | 3.2.0 → 3.2.1 |
| **Minor** | New features, sections, enhancements | 3.2.0 → 3.3.0 |
| **Major** | Complete redesign, breaking changes | 3.2.0 → 4.0.0 |

---

## Current Version

**v3.4.9** - UI/UX Polish, Dark Mode & Mobile Fixes, 404 Fallback & Regression Test Suite

The version is displayed in the footer of the website and stored in `package.json`.

### Latest Changes (v3.4.9)
- Bumped patch version to `3.4.9` across `package.json` and `package-lock.json`.
- Fixed navbar scroll jump (always-on `sticky top-0 z-40` + `scroll-mt-20`), pre-paint no-FOUC dark mode, safe `ThemeContext` `localStorage`, and dark-mode contrast across `LanguageSwitcher`, `SocialLinks`, `Skills`, `Research`, `Contact`, `Footer`, and dedicated pages.
- Fixed mobile CV dropdown width, `Skills` reveal threshold, visible mobile link labels, `BookCard` lightbox portal (`createPortal` + scroll lock + backdrop close), and `CommandPalette` keyboard/clipboard/ARIA handling.
- Added localized 404 fallback (`NotFoundPage`), instant direct hash scrolling, EN/JP search on Portfolio/Research pages, aligned `Research.jsx` publication IDs, fixed EDA typo/URL & duplicate links, removed `target="_blank"` on `mailto:`, and fixed default `og:image` (HTTP 200).
- Removed all 5 `<style jsx>` blocks, achieved 0 ESLint errors/warnings, updated both READMEs, and added 11 Playwright regression tests (`43/43` passing).

### Previous Changes (v3.4.8)
- Bumped patch version to `3.4.8` across `package.json` and `package-lock.json`.
- Synchronized `docs/VERSION.md`, `docs/CHANGELOG.md`, root `README.md`, and `srs-folio-react/README.md` with the full `v3.4.4`–`v3.4.8` release history.

### Previous Changes (v3.4.7)
- Added **Oscorp Logistics: Warehouse Operations Simulator & Digital Twin** (`v1.3.0`) as flagship Project #1 (`id: 14`) across the homepage grid, `/portfolio` page (with new `Logistics & Systems` / `物流・システム設計` filter), bilingual i18n, Command Palette quick launch, and SEO/JSON-LD metadata.
- Captured 2× HiDPI Control Tower showcase screenshot (`public/images/portfolio/logistics/oscorp_logistics.png`).
- Featured Oscorp Logistics #1 under Selected Engineering Projects across all four ATS CVs/Resumes, regenerated all four PDFs, and synced legacy copies.
- Updated root `README.md` and `srs-folio-react/README.md` stats, feature descriptions, and branch references.

### Previous Changes (v3.4.6)
- Overhauled Global ATS CV (`SR_Sujon_CV.html/pdf`) and 1-page ATS Resume (`SR_Sujon_Resume.html/pdf`) for Mid-Level Software Engineer roles in Logistics (WMS) & IT.
- Added native-quality Japanese ATS CV / 職務経歴書 (`SR_Sujon_CV_JP.html/pdf`) with Noto Sans JP typography and unified 4-tab switcher across all CV pages.
- Integrated Japanese CV selector into `Hero.jsx`, `CommandPalette.jsx`, `Contact.jsx`, and `sitemap.xml`; fixed `CommandPalette.jsx` email copy and stale `Contact.jsx` CV download link.
- Updated `About Me`, 2-line `Hero` subtitle, `Skills` grid (added Kubernetes, C# / .NET, Next.js, LangChain & RAG; upgraded Docker), `Experience`, `Education`, `Contact`, and `index.html` SEO/JSON-LD across EN/JA.

### Previous Changes (v3.4.5)
- Added dedicated Middle East ATS-friendly CV (`SR_Sujon_CV_ME.html/pdf`) and converted `SR_Sujon_CV` and `SR_Sujon_Resume` to single-column ATS-friendly layouts.
- Added Global / Middle East CV version selector in Hero CV menu and Command Palette, plus unified sticky toolbar across CV HTML pages.

### Previous Changes (v3.4.4)
- Polished CV sections and aligned Hero actions.

### Previous Changes (v3.4.3)
- Added the WorldQuant University Applied Data Science Lab as an eight-project certificate program alongside Foundations of Financial Engineering.
- Sorted certifications newest-first using available achievement dates.
- Updated certification page metadata and search keywords in English and Japanese.
- Added Applied Data Science Lab to the one-page resume under Certifications & Awards.

### Previous Changes (v3.4.2)
- **Executive Single-Page Resume (`SR_Sujon_Resume.pdf` & `.html`)**:
  - Rebuilt a strict single-page A4 resume balancing engineering leadership, distributed systems (WMS, microservices, Docker/K8s), and published clinical AI research.
  - Implemented crisp inline SVG micro-icons across contact methods (Tokyo, Email, Portfolio, LinkedIn, GitHub, Google Scholar).
  - Added editorial badges for publications (`[BOOK]`, `[IEEE XPLORE]`, `[ELSEVIER]`, `[MENDELEY DATA]`).
  - Added category badges for projects (`[LIVE SITE ↗]`, `[GITHUB ↗]`, `[KAGGLE ↗]`).
  - Integrated active hyperlinks across all project showcases (*Japan Bangladesh Advisory*, *LlamaChirp*, *Stock Price Prediction*), freelance platforms (*Takaramichi*, *Chatter AI*), publications, and verified competitive programming & research profiles.
  - Implemented two-column structure with subtle vertical border divider and verified exact 1-page fit (`PDF Page Count: 1`).
- **Hero Resume Dropdown Menu**:
  - Replaced the single "Download CV" button in `Hero.jsx` with an interactive, accessible dropdown menu featuring both the **1-Page Resume (PDF)** (primary) and the **Full Academic CV (PDF)**.
  - Implemented click-outside dismissal and keyboard navigation support.
- **Command Palette & Localization Integration**:
  - Added distinct actions for 1-Page Resume and Full CV to the Command Palette (`Ctrl+K` / `⌘K`).
  - Added bilingual translations in `en.json` and `ja.json`.

### Previous Changes (v3.4.1)
- **BookCard Interactive 10-Page Preview**:
  - Integrated 10 high-resolution (300 DPI, 1800×2700) preview pages showcasing the book's roadmap, mental models, latency ladder, multi-tier caching, chaos blast-radius, real outage post-mortems, distributed locking, LLM token economics, and operational runbooks.
  - Implemented intuitive 10-page thumbnail strip and numbered quick-navigation rail.
- **Lightbox Reader Zoom & Legibility Enhancements**:
  - Added dedicated header zoom control toolbar (`+` Zoom In up to 2.5x, `-` Zoom Out down to 1.0x, percentage indicator button and reset).
  - Implemented double-click to toggle between normal view (1.0x) and enlarged reading view (1.6x) with dynamic `cursor-zoom-in` / `cursor-zoom-out` cues.
  - Enlarged viewer modal width (`max-w-6xl`) and image display height (`max-h-[75vh]`) with smooth vertical scrolling for reading technical diagrams and formulas.
  - Added full keyboard navigation: `+`/`=` to zoom in, `-` to zoom out, `0` to reset zoom, `←`/`→` arrow keys to navigate pages, `Escape` to close.
- **Button Alignment & UX Polish**:
  - Restored clean, symmetrical 2-button action layout (`[Get on Gumroad (flex-1)]` + `[Explore 5-Part Journey]`), removing redundant standalone preview buttons.
  - Retained instant access to the full 10-page preview via the book card cover, switcher tabs, and expand icons.
- **Asset Path Harmonization**:
  - Centralized all book imagery into `/images/publications/books/arch_scale_chaos/` across `BookCard.jsx`, `Research.jsx`, `ResearchPage.jsx`, `index.html`, and `sitemap.xml`.

---

## Versioning Strategy

This project follows [Semantic Versioning](https://semver.org/) (SemVer):

```
MAJOR.MINOR.PATCH (e.g., 3.2.0)
```

### When to Increment:

1. **MAJOR** version (X.0.0) - Breaking changes
   - Complete redesign
   - Major architectural changes
   - Removal of features
   - Changes that break backward compatibility
   
   Example: `3.2.0 → 4.0.0`

2. **MINOR** version (x.X.0) - New features (backward compatible)
   - New sections added
   - New components
   - Feature enhancements
   - Non-breaking improvements
   
   Example: `3.2.0 → 3.3.0`

3. **PATCH** version (x.x.X) - Bug fixes and small changes
   - Bug fixes
   - Typo corrections
   - Performance improvements
   - Small styling adjustments
   
   Example: `3.2.0 → 3.2.1`

---

## 🚀 Quick Start: Release Your First Update

Let's say you fix a bug:

```bash
# 1. Make your fix and commit
git add .
git commit -m "Fix navigation bug"

# 2. Bump version automatically
npm run version:patch

# 3. Update CHANGELOG.md (add your changes)

# 4. Commit changelog
git add CHANGELOG.md
git commit -m "Update changelog for v3.2.1"

# 5. Create Git tag
git tag -a v3.2.1 -m "Bug fix release"

# 6. Push everything
git push origin renovate/srs-folio-2 --tags
```

Done! Vercel auto-deploys, and your site shows v3.2.1 in the footer!

---

## Complete Release Process

### Step-by-Step

1. **Make your changes** and commit them:
   ```bash
   git add .
   git commit -m "Add new feature X"
   ```

2. **Bump the version** using npm scripts:
   ```bash
   npm run version:patch   # or minor/major
   ```

3. **Update CHANGELOG.md**:
   - Add a new section with version number and date
   - List all changes under appropriate categories (Added, Changed, Fixed, Removed)
   - See CHANGELOG.md for format examples

4. **Commit the changelog**:
   ```bash
   git add CHANGELOG.md
   git commit -m "Update changelog for v3.2.1"
   ```

5. **Create a Git tag**:
   ```bash
   git tag -a v3.2.1 -m "Release v3.2.1: Bug fixes and improvements"
   ```

6. **Push everything to GitHub**:
   ```bash
   git push origin renovate/srs-folio-2
   git push origin --tags
   ```

7. **Create a GitHub Release** (optional but recommended):
   - Go to GitHub repository
   - Click "Releases" → "Create a new release"
   - Select the tag you just created
   - Copy content from CHANGELOG.md
   - Publish the release

8. **Deploy automatically**:
   - Vercel will auto-deploy the new version
   - Verify the deployment

---

## Manual Version Update

If you prefer to update the version manually:

1. Edit `package.json`:
   ```json
   {
     "version": "3.2.1"
   }
   ```

2. Follow steps 3-8 from the Complete Release Process above.

---

## 🎨 What You'll See

**Website Footer (Bottom):**
```
Copyright © 2026, SR Sujon. All rights reserved.
Made with ❤ by SR Sujon
v3.2.0
```

The version updates automatically when you change package.json!

---

## Example Release Scenarios

### Scenario 1: Fixed a typo in About section
```bash
# Make the fix
git add .
git commit -m "Fix typo in About section"

# Bump patch version (3.2.0 → 3.2.1)
npm run version:patch

# Update changelog
# ... edit CHANGELOG.md ...

git add CHANGELOG.md
git commit -m "Update changelog for v3.2.1"

# Tag and push
git tag -a v3.2.1 -m "Fix typo in About section"
git push origin renovate/srs-folio-2 --tags
```

### Scenario 2: Added a new Blog section
```bash
# Make the changes
git add .
git commit -m "Add Blog section with article listings"

# Bump minor version (3.2.0 → 3.3.0)
npm run version:minor

# Update changelog
# ... edit CHANGELOG.md ...

git add CHANGELOG.md
git commit -m "Update changelog for v3.3.0"

# Tag and push
git tag -a v3.3.0 -m "Add Blog section"
git push origin renovate/srs-folio-2 --tags
```

### Scenario 3: Complete redesign
```bash
# Make the changes
git add .
git commit -m "Complete portfolio redesign with new architecture"

# Bump major version (3.2.0 → 4.0.0)
npm run version:major

# Update changelog with breaking changes
# ... edit CHANGELOG.md ...

git add CHANGELOG.md
git commit -m "Update changelog for v4.0.0"

# Tag and push
git tag -a v4.0.0 -m "Version 4.0.0: Complete redesign"
git push origin renovate/srs-folio-2 --tags
```

---

## Best Practices

1. **Always update CHANGELOG.md** when releasing
2. **Use meaningful commit messages** following conventional commits
3. **Test thoroughly** before bumping version
4. **Create Git tags** for all releases
5. **Document breaking changes** clearly in CHANGELOG
6. **Keep versions in sync** between package.json and Git tags
7. **Test the dev server** before deploying: `npm run dev`
8. **Verify footer displays** the correct version

---

## Rollback a Version

If you need to rollback to a previous version:

```bash
# List all tags
git tag -l

# Checkout a specific version
git checkout v3.2.0

# Or revert to a previous version in the current branch
git revert <commit-hash>
```

---

## 📁 Files Modified by Version System

1. **package.json**
   - Version field: Stores current version
   - Scripts: version:patch, version:minor, version:major

2. **Footer.jsx**
   - Imports version from package.json
   - Displays version below copyright

3. **CHANGELOG.md**
   - Documents all changes
   - Template for future updates

4. **VERSION.md** (this file)
   - Complete versioning guide
   - Step-by-step examples
   - Best practices

---

## 📖 Need Help?

- **This guide**: VERSION.md (you are here)
- **Change history**: CHANGELOG.md
- **Semantic Versioning**: https://semver.org/
- **Keep a Changelog**: https://keepachangelog.com/
- **npm version docs**: https://docs.npmjs.com/cli/v8/commands/npm-version

---

## 🎉 You're All Set!

Your portfolio now has professional version management. Every release is tracked, documented, and visible to visitors!

**Next Steps:**
1. Test the dev server: `npm run dev`
2. Check footer shows current version
3. When you make changes, use the version scripts
4. Keep CHANGELOG.md updated

Happy versioning! 🚀
