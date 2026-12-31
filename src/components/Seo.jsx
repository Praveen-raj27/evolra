import { useEffect } from 'react';
import { DEFAULT_SOCIAL_IMAGE, SITE_URL } from '../seo';

function updateMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function Seo({ title, description, path, image = DEFAULT_SOCIAL_IMAGE, structuredData }) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path}`;
    document.title = title;

    updateMeta('name', 'description', description);
    updateMeta('name', 'robots', 'index, follow, max-image-preview:large');
    updateMeta('property', 'og:type', 'website');
    updateMeta('property', 'og:site_name', 'REVOLRA');
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:url', canonicalUrl);
    updateMeta('property', 'og:image', image);
    updateMeta('property', 'og:image:alt', `${title} — REVOLRA`);
    updateMeta('name', 'twitter:card', 'summary_large_image');
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);
    updateMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let schema = document.getElementById('page-structured-data');
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'page-structured-data';
      schema.type = 'application/ld+json';
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(structuredData);
  }, [description, image, path, structuredData, title]);

  return null;
}

export default Seo;
