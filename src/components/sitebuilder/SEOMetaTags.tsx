import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOMetaTagsProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'course' | 'product';
  author?: string;
  publishedAt?: string;
  modifiedAt?: string;
  keywords?: string[];
  noIndex?: boolean;
  canonicalUrl?: string;
  twitterHandle?: string;
  siteName?: string;
}

export const SEOMetaTags: React.FC<SEOMetaTagsProps> = ({
  title = 'Omugwo Academy',
  description = 'Empowering mothers through modern postpartum care education',
  image = '/og-image.jpg',
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website',
  author,
  publishedAt,
  modifiedAt,
  keywords = [],
  noIndex = false,
  canonicalUrl,
  twitterHandle = '@omugwoacademy',
  siteName = 'Omugwo Academy',
}) => {
  const fullTitle = title === siteName ? title : `${title} | ${siteName}`;
  const defaultImage = image.startsWith('http') ? image : `${typeof window !== 'undefined' ? window.location.origin : ''}${image}`;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content={author || siteName} />
      
      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      )}
      
      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={defaultImage} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_NG" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={twitterHandle} />
      <meta name="twitter:creator" content={twitterHandle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={defaultImage} />
      
      {/* Article-specific meta tags */}
      {type === 'article' && publishedAt && (
        <>
          <meta property="article:published_time" content={publishedAt} />
          {modifiedAt && <meta property="article:modified_time" content={modifiedAt} />}
          {author && <meta property="article:author" content={author} />}
        </>
      )}
      
      {/* Course-specific meta tags */}
      {type === 'course' && (
        <>
          <meta property="og:price:currency" content="NGN" />
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Course',
              name: title,
              description: description,
              provider: {
                '@type': 'Organization',
                name: siteName,
                sameAs: url,
              },
            })}
          </script>
        </>
      )}
      
      {/* Structured Data for Organization */}
      {type === 'website' && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: siteName,
            url: url,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${url}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          })}
        </script>
      )}
    </Helmet>
  );
};

// Sitemap generator function
export const generateSitemap = async (supabase: any): Promise<string> => {
  const baseUrl = 'https://omugwoacademy.com';
  
  // Fetch all pages
  const { data: pages } = await supabase
    .from('site_pages')
    .select('slug, updated_at, page_type')
    .eq('status', 'published');
  
  // Fetch all courses
  const { data: courses } = await supabase
    .from('courses')
    .select('slug, updated_at')
    .eq('is_published', true);
  
  // Fetch all webinars
  const { data: webinars } = await supabase
    .from('webinars')
    .select('id, scheduled_at')
    .order('scheduled_at', { ascending: true });
  
  // Fetch all community spaces
  const { data: spaces } = await supabase
    .from('community_spaces')
    .select('slug, updated_at')
    .eq('is_active', true);
  
  const urls: string[] = [];
  
  // Static pages
  const staticPages = ['', 'about', 'courses', 'webinars', 'community', 'contact'];
  staticPages.forEach(page => {
    urls.push(`
    <url>
      <loc>${baseUrl}/${page}</loc>
      <changefreq>weekly</changefreq>
      <priority>${page === '' ? '1.0' : '0.8'}</priority>
    </url>`);
  });
  
  // Dynamic pages from site builder
  pages?.forEach((page: any) => {
    urls.push(`
    <url>
      <loc>${baseUrl}/${page.slug}</loc>
      <lastmod>${page.updated_at}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>${page.page_type === 'home' ? '1.0' : '0.6'}</priority>
    </url>`);
  });
  
  // Course pages
  courses?.forEach((course: any) => {
    urls.push(`
    <url>
      <loc>${baseUrl}/courses/${course.slug}</loc>
      <lastmod>${course.updated_at}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.9</priority>
    </url>`);
  });
  
  // Webinar pages
  webinars?.forEach((webinar: any) => {
    urls.push(`
    <url>
      <loc>${baseUrl}/webinars/${webinar.id}</loc>
      <lastmod>${webinar.scheduled_at}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>`);
  });
  
  // Community spaces
  spaces?.forEach((space: any) => {
    urls.push(`
    <url>
      <loc>${baseUrl}/community/${space.slug}</loc>
      <lastmod>${space.updated_at}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.7</priority>
    </url>`);
  });
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('')}
</urlset>`;
};

// Analytics tracking component for page builder
interface AnalyticsTrackerProps {
  pageId: string;
  pageType: string;
}

export const AnalyticsTracker: React.FC<AnalyticsTrackerProps> = ({ pageId, pageType }) => {
  React.useEffect(() => {
    // Track page view
    const trackPageView = async () => {
      try {
        await fetch('/api/analytics/pageview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            page_id: pageId,
            page_type: pageType,
            url: window.location.href,
            referrer: document.referrer,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (error) {
        console.error('Analytics tracking error:', error);
      }
    };
    
    // Track block interactions
    const handleBlockInteraction = (e: Event) => {
      const target = e.target as HTMLElement;
      const blockId = target.closest('[data-block-id]')?.getAttribute('data-block-id');
      const blockType = target.closest('[data-block-type]')?.getAttribute('data-block-type');
      
      if (blockId && blockType) {
        fetch('/api/analytics/interaction', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            page_id: pageId,
            block_id: blockId,
            block_type: blockType,
            interaction_type: e.type, // 'click', 'hover', etc.
            timestamp: new Date().toISOString(),
          }),
        }).catch(() => {});
      }
    };
    
    trackPageView();
    
    // Add click tracking
    document.addEventListener('click', handleBlockInteraction);
    
    return () => {
      document.removeEventListener('click', handleBlockInteraction);
    };
  }, [pageId, pageType]);
  
  return null;
};

export default SEOMetaTags;
