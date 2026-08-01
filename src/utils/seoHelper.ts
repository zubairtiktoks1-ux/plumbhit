export interface MetaTagProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  schemas?: object[];
}

export const updateSEOMetadata = ({
  title,
  description,
  canonicalUrl = window.location.href,
  ogType = 'website',
  ogImage = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
  schemas = []
}: MetaTagProps) => {
  // Update document title
  document.title = title;

  // Update or create meta description
  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', description);

  // Update canonical link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Open Graph Tags
  const ogTags: Record<string, string> = {
    'og:title': title,
    'og:description': description,
    'og:type': ogType,
    'og:url': canonicalUrl,
    'og:image': ogImage,
    'og:site_name': 'Atlanta Plumbing'
  };

  Object.entries(ogTags).forEach(([property, content]) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('property', property);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  // Inject dynamic JSON-LD schemas
  const existingScripts = document.querySelectorAll('script[type="application/ld+json"].dynamic-schema');
  existingScripts.forEach((script) => script.remove());

  schemas.forEach((schemaData) => {
    if (!schemaData) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.className = 'dynamic-schema';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
  });
};
