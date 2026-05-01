import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

/**
 * End-of-article CTA — selects the right CTA based on the blog post's category slug.
 * Per CEO copy doc (April 2026), Page 6 — Blog: 7 category-specific CTAs + a fallback.
 */

type CTAConfig = {
  heading: string;
  body: string;
  linkText: string;
  href: string;
};

// Map of normalised category slug → CTA config.
// Keys are lowercase, hyphenated. The matcher below also accepts a few common
// alternative slugs / names (e.g. "ppd" → mental-health).
const CTA_BY_CATEGORY: Record<string, CTAConfig> = {
  'postpartum-recovery': {
    heading: 'Want structured support through your recovery?',
    body: 'The Omugwo Course for Moms covers your physical healing, emotional shifts, and daily rhythms in detail — in short, clear lessons you can return to throughout the first weeks.',
    linkText: 'Explore the Moms Course',
    href: '/courses/moms-course',
  },
  breastfeeding: {
    heading: 'Breastfeeding is learned. So is the support around it.',
    body: 'The Omugwo Course for Moms includes a dedicated module on breastfeeding — what helps, what makes it harder, and how to work through the most common challenges.',
    linkText: 'See what the course covers',
    href: '/courses/moms-course',
  },
  'mental-health': {
    heading: 'You do not have to figure this out alone.',
    body: 'If you are navigating postpartum depression, baby blues, or just the weight of early motherhood, Omugwo Academy has resources built for exactly this season. And if you would like to speak with Dr. Megor directly, a private consultation is available.',
    linkText: 'Book a consultation',
    href: '/service',
  },
  'newborn-care': {
    heading: 'Knowing your baby makes everything calmer.',
    body: 'The Omugwo Course for Moms walks through newborn care in plain, practical language — what your baby needs, what the cues mean, and how to build a routine that works.',
    linkText: 'Explore the Moms Course',
    href: '/courses/moms-course',
  },
  'for-dads': {
    heading: 'Ready to show up well?',
    body: 'The Omugwo Course for Dads gives you clear, practical direction — what your partner is going through, how to bond with your baby, and how to be genuinely useful in the early weeks.',
    linkText: 'Start the Dads Course',
    href: '/courses/dads-course',
  },
  'african-traditions': {
    heading: 'The wisdom was always there. We rebuilt it for modern life.',
    body: 'Omugwo Academy brings the structure of traditional African postpartum care into a format that works for professional and diaspora families. Explore the courses and resources to see what that looks like in practice.',
    linkText: 'Explore Omugwo Academy',
    href: '/courses',
  },
  pregnancy: {
    heading: 'Preparation does not end at delivery.',
    body: 'Most families plan carefully for birth. Omugwo Academy helps you plan for what comes after — the recovery, the newborn care, and the first 40 days. Start with the free checklist below.',
    linkText: 'Get the First 40 Days Checklist',
    href: '/#first-40-days',
  },
};

// Aliases — common alternate slugs map to the canonical key.
const ALIASES: Record<string, string> = {
  recovery: 'postpartum-recovery',
  postpartum: 'postpartum-recovery',
  'baby-blues': 'mental-health',
  ppd: 'mental-health',
  'postpartum-depression': 'mental-health',
  'mental-health-baby-blues-ppd': 'mental-health',
  newborn: 'newborn-care',
  dads: 'for-dads',
  fathers: 'for-dads',
  'omugwo-culture': 'african-traditions',
  culture: 'african-traditions',
  labour: 'pregnancy',
  labor: 'pregnancy',
  'pregnancy-labour': 'pregnancy',
};

const FALLBACK: CTAConfig = {
  heading: 'Continue your preparation with Omugwo Academy.',
  body: 'Our courses, consultations, and free resources are built to support every family in the early weeks after birth. Find the right next step for where you are.',
  linkText: 'Explore Courses',
  href: '/courses',
};

const normaliseSlug = (input: string): string => {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/--+/g, '-');
};

const resolveCTA = (categorySlug?: string | null, categoryName?: string | null): CTAConfig => {
  const candidates = [categorySlug, categoryName]
    .filter(Boolean)
    .map((s) => normaliseSlug(s as string));

  for (const key of candidates) {
    if (CTA_BY_CATEGORY[key]) return CTA_BY_CATEGORY[key];
    if (ALIASES[key] && CTA_BY_CATEGORY[ALIASES[key]]) {
      return CTA_BY_CATEGORY[ALIASES[key]];
    }
  }

  return FALLBACK;
};

export type EndOfArticleCTAProps = {
  categorySlug?: string | null;
  categoryName?: string | null;
};

export const EndOfArticleCTA: React.FC<EndOfArticleCTAProps> = ({
  categorySlug,
  categoryName,
}) => {
  const cta = resolveCTA(categorySlug, categoryName);

  return (
    <Card className="p-8 md:p-12 bg-gradient-to-br from-primary-50 to-amber-50 border-primary-100 my-12">
      <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 leading-tight">
        {cta.heading}
      </h3>
      <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">{cta.body}</p>
      <Link to={cta.href}>
        <Button rightIcon={<ArrowRight className="w-4 h-4" />}>{cta.linkText}</Button>
      </Link>
    </Card>
  );
};

export default EndOfArticleCTA;
