import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface SitemapEntry {
  url: string;
  lastModified: string;
  priority: number;
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
}

export function useSitemapGenerator() {
  const [sitemap, setSitemap] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const generateSitemap = useCallback(async (baseUrl: string) => {
    setIsLoading(true);
    try {
      const entries: SitemapEntry[] = [];

      // Add static pages
      entries.push(
        { url: `${baseUrl}/`, lastModified: new Date().toISOString(), priority: 1.0, changeFrequency: 'weekly' },
        { url: `${baseUrl}/courses`, lastModified: new Date().toISOString(), priority: 0.9, changeFrequency: 'daily' },
        { url: `${baseUrl}/community`, lastModified: new Date().toISOString(), priority: 0.8, changeFrequency: 'hourly' },
        { url: `${baseUrl}/webinars`, lastModified: new Date().toISOString(), priority: 0.8, changeFrequency: 'daily' },
        { url: `${baseUrl}/about`, lastModified: new Date().toISOString(), priority: 0.5, changeFrequency: 'monthly' }
      );

      // Fetch dynamic pages from site builder
      const { data: pages, error: pagesError } = await supabase
        .from('site_pages')
        .select('slug, updated_at')
        .eq('status', 'published');

      if (!pagesError && pages) {
        pages.forEach(page => {
          entries.push({
            url: `${baseUrl}/${page.slug}`,
            lastModified: page.updated_at || new Date().toISOString(),
            priority: 0.7,
            changeFrequency: 'weekly',
          });
        });
      }

      // Fetch courses
      const { data: courses, error: coursesError } = await supabase
        .from('courses')
        .select('slug, updated_at')
        .eq('is_published', true);

      if (!coursesError && courses) {
        courses.forEach(course => {
          entries.push({
            url: `${baseUrl}/courses/${course.slug}`,
            lastModified: course.updated_at || new Date().toISOString(),
            priority: 0.8,
            changeFrequency: 'weekly',
          });
        });
      }

      // Fetch webinars
      const { data: webinars, error: webinarsError } = await supabase
        .from('webinars')
        .select('id, date')
        .eq('is_published', true);

      if (!webinarsError && webinars) {
        webinars.forEach(webinar => {
          entries.push({
            url: `${baseUrl}/webinars/${webinar.id}`,
            lastModified: webinar.date || new Date().toISOString(),
            priority: 0.7,
            changeFrequency: 'daily',
          });
        });
      }

      // Generate XML
      const xml = generateSitemapXML(entries);
      setSitemap(xml);
      return xml;
    } catch (err) {
      console.error('Error generating sitemap:', err);
      return '';
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    sitemap,
    isLoading,
    generateSitemap,
  };
}

function generateSitemapXML(entries: SitemapEntry[]): string {
  const urls = entries.map(entry => `
  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <lastmod>${entry.lastModified}</lastmod>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
