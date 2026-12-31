import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import {
  DEFAULT_SOCIAL_IMAGE,
  HOME_DESCRIPTION,
  HOME_TITLE,
  RESTORA_DESCRIPTION,
  RESTORA_TITLE,
  SITE_URL,
  homeStructuredData,
  restoraStructuredData,
} from './src/seo.js'

function htmlEscape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

function setMeta(html, attribute, key, value) {
  const tag = `<meta ${attribute}="${key}" content="${htmlEscape(value)}" />`
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${key}["'])[^>]*>`, 'i')
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`)
}

function setCanonical(html, url) {
  const tag = `<link rel="canonical" href="${url}" />`
  const pattern = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `    ${tag}\n  </head>`)
}

function applySeo(html, { title, description, path, structuredData }) {
  const canonicalUrl = `${SITE_URL}${path}`
  let result = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${htmlEscape(title)}</title>`)
  result = setMeta(result, 'name', 'description', description)
  result = setMeta(result, 'name', 'robots', 'index, follow, max-image-preview:large')
  result = setMeta(result, 'property', 'og:type', 'website')
  result = setMeta(result, 'property', 'og:site_name', 'REVOLRA')
  result = setMeta(result, 'property', 'og:title', title)
  result = setMeta(result, 'property', 'og:description', description)
  result = setMeta(result, 'property', 'og:url', canonicalUrl)
  result = setMeta(result, 'property', 'og:image', DEFAULT_SOCIAL_IMAGE)
  result = setMeta(result, 'property', 'og:image:alt', `${title} — REVOLRA`)
  result = setMeta(result, 'name', 'twitter:card', 'summary_large_image')
  result = setMeta(result, 'name', 'twitter:title', title)
  result = setMeta(result, 'name', 'twitter:description', description)
  result = setMeta(result, 'name', 'twitter:image', DEFAULT_SOCIAL_IMAGE)
  result = setCanonical(result, canonicalUrl)

  const schemaTag = `<script id="page-structured-data" type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`
  const schemaPattern = /<script id="page-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/i
  result = schemaPattern.test(result)
    ? result.replace(schemaPattern, schemaTag)
    : result.replace('</head>', `    ${schemaTag}\n  </head>`)

  return result
}

function routeSeoPages() {
  let outputDirectory
  let isBuild = false

  return {
    name: 'route-seo-pages',
    configResolved(config) {
      isBuild = config.command === 'build'
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      if (!isBuild) return

      const indexPath = resolve(outputDirectory, 'index.html')
      const sourceHtml = await readFile(indexPath, 'utf8')
      const homeHtml = applySeo(sourceHtml, {
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
        path: '/',
        structuredData: homeStructuredData,
      })
      await writeFile(indexPath, homeHtml)

      const restoraPath = resolve(outputDirectory, 'restora/index.html')
      await mkdir(dirname(restoraPath), { recursive: true })
      await writeFile(
        restoraPath,
        applySeo(homeHtml, {
          title: RESTORA_TITLE,
          description: RESTORA_DESCRIPTION,
          path: '/restora',
          structuredData: restoraStructuredData,
        }),
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), routeSeoPages()],
})
