import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  type?: 'website' | 'article' | 'profile' | 'discussion';
  image?: string;
  noindex?: boolean;
  publishedTime?: string;
  author?: string;
  schema?: Record<string, any> | Record<string, any>[]; // Support single object or array
}

const SEOHead: React.FC<SEOHeadProps> = ({ 
  title, 
  description, 
  canonicalUrl, 
  type = 'website',
  image = 'https://safecircles.com/og-social-card.jpg', // Should be a real URL in production
  noindex = false,
  publishedTime,
  author,
  schema
}) => {
  const location = useLocation();
  const siteName = "SafeCircles";
  const baseUrl = "https://safecircles.com";
  const currentUrl = canonicalUrl || `${baseUrl}${location.pathname}`;

  useEffect(() => {
    // 1. Update Document Title
    document.title = `${title} | ${siteName}`;

    // 2. Helper to update/create meta tags
    const setMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setOgMeta = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Standard SEO Meta Tags
    setMeta('description', description);
    setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('author', author || siteName);

    // 4. Canonical URL (Crucial for preventing duplicate content)
    let linkCanon = document.querySelector('link[rel="canonical"]');
    if (!linkCanon) {
      linkCanon = document.createElement('link');
      linkCanon.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanon);
    }
    linkCanon.setAttribute('href', currentUrl);

    // 5. Open Graph (Facebook, LinkedIn, Discord)
    setOgMeta('og:url', currentUrl);
    setOgMeta('og:type', type === 'discussion' ? 'article' : type);
    setOgMeta('og:title', title);
    setOgMeta('og:description', description);
    setOgMeta('og:image', image);
    setOgMeta('og:site_name', siteName);
    setOgMeta('og:locale', 'en_US');
    if (publishedTime) setOgMeta('article:published_time', publishedTime);
    if (author) setOgMeta('article:author', author);

    // 6. Twitter Cards (X)
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image);

    // 7. Inject JSON-LD Schema (The "Secret Sauce" for Rich Snippets)
    const existingScript = document.getElementById('seo-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', 'seo-schema');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup handled by replacements above
    };
  }, [title, description, currentUrl, type, image, noindex, schema, publishedTime, author]);

  return null;
};

export default SEOHead;