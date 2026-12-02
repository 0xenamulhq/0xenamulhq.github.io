// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// ---------------------------------------------------------------------------
// Deployment settings
// ---------------------------------------------------------------------------
// SITE_URL  -> full public URL of the site, e.g. https://enamul.github.io
// BASE_PATH -> sub-path the site is served from.
//   * User site  (repo named <user>.github.io)  -> "/"
//   * Project site (any other repo name)        -> "/<repo-name>"
//   * Netlify / custom domain                   -> "/"
//
// The GitHub Actions workflow (.github/workflows/deploy.yml) sets both values
// automatically, so you normally never edit this file. For local builds the
// defaults below are used.
// ---------------------------------------------------------------------------
const site = process.env.SITE_URL || 'https://your-username.github.io';
const base = process.env.BASE_PATH || '/';
// Set by scripts/build.mjs while building the unlisted admin copy. It gets no sitemap.
const hiddenBuild = process.env.HIDDEN_BUILD === '1';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // The dev server only listens on localhost. Do not expose it to a network:
  // it serves the admin view.
  server: { host: false },
  integrations: hiddenBuild
    ? []
    : [
        sitemap({
          // Admin pages never exist in the public build, and are kept out of any sitemap anyway.
          filter: (page) => !page.includes('/admin'),
        }),
      ],
  build: {
    // Keep styles in files so the Content Security Policy does not need inline <style> blocks for them.
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts into HTML: the CSP only allows script-src 'self'.
      assetsInlineLimit: 0,
    },
  },
  markdown: {
    // Syntax highlighting for fenced code blocks (http, bash, php, python, java, js...)
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
