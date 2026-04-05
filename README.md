# Liberty ABA Academy — Website

A static marketing website for **Liberty ABA Academy**, an Applied Behavior Analysis (ABA) therapy center located in Grapevine, Texas. The site provides families with information about services, staff, insurance, and a way to request a tour.

---

## Architecture Overview

The site is a single-file static HTML page (`index.html`) with no build toolchain or external dependencies. All CSS is embedded in `<style>` tags within the HTML file. Minimal JavaScript handles scroll-based navigation behavior. Fonts are loaded from Google Fonts CDN.

**Design system highlights:**
- CSS custom properties for the color palette (navy, violet, blue, teal, gold)
- Cormorant Garamond (serif) for headings; DM Sans (sans-serif) for body copy
- Keyframe animations (`fadeUp`, `fadeIn`) and backdrop blur effects
- Anchor-based in-page navigation

---

## Prerequisites

- No build tools, runtimes, or package managers required.
- Any modern web browser or a local static file server is sufficient.

---

## Local Development Setup

1. Clone the repository:
   ```bash
   git clone git@github.com:Code-Adept-Technologies/liberty-aba-academy-website.git
   cd liberty-aba-academy-website
   ```

2. Open the site locally. Options:
   - Open `index.html` directly in a browser (`file://` protocol), **or**
   - Serve with any static file server, for example:
     ```bash
     npx serve .
     # or
     python3 -m http.server 8080
     ```

No environment variables, secrets, or database connections are required.

---

## Running Tests

There is currently no automated test suite. Manual browser testing across viewport sizes (desktop, tablet, mobile) is the primary verification method.

---

## Deployment Notes

The site is a single static file and can be deployed to any static hosting platform:

- **Azure Static Web Apps** (preferred for CEC-aligned deployments)
- GitHub Pages, Netlify, or any CDN-backed blob storage (Azure Blob + Static Website)

Deployment consists of uploading `index.html` (and any future assets) to the hosting target. No build step is required.

---

## Azure Resources

| Resource | Purpose |
|---|---|
| Azure Static Web Apps *(planned)* | Static site hosting and global CDN delivery |

---

## Links

- **Repository:** [Code-Adept-Technologies/liberty-aba-academy-website](https://github.com/Code-Adept-Technologies/liberty-aba-academy-website)
- **Contact listed on site:** christa@LibertyABAAcademy.com
