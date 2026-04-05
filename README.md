# Liberty ABA Academy — Website

A static marketing website for **Liberty ABA Academy**, an Applied Behavior Analysis (ABA) therapy center located in Grapevine, Texas. The site provides families with information about services, staff, insurance, and a way to request a tour.

---

## Architecture Overview

The site is a single-page static website (`index.html`) with an external stylesheet (`styles.css`). No build toolchain or package manager is required. Minimal JavaScript handles scroll-based navigation behavior and the mobile hamburger menu. Fonts are loaded from Google Fonts CDN.

**Design system highlights:**
- CSS custom properties for the color palette (navy, violet, blue, teal, gold)
- Cormorant Garamond (serif) for headings; DM Sans (sans-serif) for body copy
- Fully responsive layout with breakpoints at 1024px, 768px, and 480px
- Anchor-based in-page navigation with fixed nav offset handling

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

## Deployment

The site is hosted on **GitHub Pages** from the `develop` branch.

To deploy, merge changes into `develop` and push. GitHub Pages will serve the updated site automatically from the repository root.

No build step is required — all files are served as-is.

---

## Links

- **Repository:** [Code-Adept-Technologies/liberty-aba-academy-website](https://github.com/Code-Adept-Technologies/liberty-aba-academy-website)
- **Live Site:** [https://code-adept-technologies.github.io/liberty-aba-academy-website](https://code-adept-technologies.github.io/liberty-aba-academy-website)
- **Contact listed on site:** christa@LibertyABAAcademy.com
