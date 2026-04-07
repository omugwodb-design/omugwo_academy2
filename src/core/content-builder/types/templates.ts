/**
 * Content Templates - Pre-built templates for all builder modes
 */

import type { UnifiedBlock, ContentTemplate, BuilderMode } from './blocks';
import { createBlock } from './blockRegistry';
import { ALL_BLOG_TEMPLATES_EXTENDED } from './blog-templates-extended';

// Helper to create template blocks
const createTemplateBlocks = (blockConfigs: Array<{ type: any; content?: any; styles?: any }>): UnifiedBlock[] => {
  return blockConfigs.map(config => createBlock(config.type, {
    content: config.content,
    styles: config.styles,
  }));
};

// Blog Templates
export const BLOG_TEMPLATES: ContentTemplate[] = [
  ...ALL_BLOG_TEMPLATES_EXTENDED,
  {
    id: 'blog-standard',
    name: 'Standard Blog Post',
    description: 'Clean, readable blog post layout',
    category: 'blog',
    mode: 'blog',
    isPremium: false,
    tags: ['blog', 'article', 'standard'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'Blog Post Title', level: 1 }, styles: { fontSize: '32px', marginBottom: '16px' } },
      { type: 'paragraph', content: { text: 'Introduction paragraph that hooks your readers and sets up the main topic of your article...' } },
      { type: 'image', content: { url: 'https://placehold.co/800x400/e2e8f0/64748b?text=Featured+Image', alt: 'Featured image' } },
      { type: 'heading', content: { text: 'Section Heading', level: 2 }, styles: { fontSize: '24px' } },
      { type: 'paragraph', content: { text: 'Main content paragraph with detailed information about your topic...' } },
      { type: 'list', content: { items: ['Key point one', 'Key point two', 'Key point three'], style: 'bullet' } },
      { type: 'quote', content: { text: 'An insightful quote that reinforces your main message.', author: 'Author Name' } },
      { type: 'heading', content: { text: 'Conclusion', level: 2 }, styles: { fontSize: '24px' } },
      { type: 'paragraph', content: { text: 'Wrap up your thoughts and provide a clear call to action for your readers.' } },
    ]),
  },
  {
    id: 'blog-listicle',
    name: 'Listicle',
    description: 'Numbered list article format',
    category: 'blog',
    mode: 'blog',
    isPremium: false,
    tags: ['blog', 'list', 'listicle'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: '10 Amazing Things You Need to Know', level: 1 }, styles: { fontSize: '32px' } },
      { type: 'paragraph', content: { text: 'Discover the top 10 insights that will change how you think about...' } },
      { type: 'heading', content: { text: '1. First Item', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Description of the first item on your list...' } },
      { type: 'heading', content: { text: '2. Second Item', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Description of the second item on your list...' } },
      { type: 'heading', content: { text: '3. Third Item', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Description of the third item on your list...' } },
    ]),
  },
  {
    id: 'blog-howto',
    name: 'How-To Guide',
    description: 'Step-by-step tutorial format',
    category: 'blog',
    mode: 'blog',
    isPremium: false,
    tags: ['blog', 'tutorial', 'how-to'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'How to [Achieve Desired Outcome]', level: 1 }, styles: { fontSize: '32px' } },
      { type: 'paragraph', content: { text: 'Learn exactly how to accomplish your goal with this comprehensive guide.' } },
      { type: 'heading', content: { text: 'What You\'ll Need', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'list', content: { items: ['Item 1', 'Item 2', 'Item 3'], style: 'bullet' } },
      { type: 'heading', content: { text: 'Step 1: Getting Started', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Detailed instructions for the first step...' } },
      { type: 'image', content: { url: 'https://placehold.co/600x300/e2e8f0/64748b?text=Step+1+Screenshot', alt: 'Step 1' } },
      { type: 'heading', content: { text: 'Step 2: Moving Forward', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Detailed instructions for the second step...' } },
    ]),
  },
];


// Landing Page Templates
export const LANDING_TEMPLATES: ContentTemplate[] = [
  {
    id: 'landing-lead-capture',
    name: 'Lead Capture',
    description: 'Simple landing page to capture leads',
    category: 'landing',
    mode: 'landing',
    isPremium: false,
    tags: ['landing', 'lead', 'optin'],
    blocks: createTemplateBlocks([
      { 
        type: 'hero', 
        content: { 
          heading: 'Get Your Free Guide', 
          subheading: 'Download our comprehensive guide and transform your results today.',
          ctaText: 'Download Now',
          ctaUrl: '#',
        },
        styles: { padding: { top: 80, bottom: 80, left: 24, right: 24 } }
      },
      { 
        type: 'features', 
        styles: { padding: { top: 64, bottom: 64, left: 24, right: 24 } }
      },
      { 
        type: 'lead_form', 
        content: { heading: 'Get Instant Access', buttonText: 'Send Me the Guide' },
        styles: { padding: { top: 48, bottom: 48, left: 24, right: 24 } }
      },
    ]),
  },
  {
    id: 'landing-product',
    name: 'Product Landing',
    description: 'Showcase a product with features and benefits',
    category: 'landing',
    mode: 'landing',
    isPremium: false,
    tags: ['landing', 'product', 'sales'],
    blocks: createTemplateBlocks([
      { 
        type: 'hero', 
        content: { 
          heading: 'The Ultimate Solution', 
          subheading: 'Everything you need to succeed, all in one place.',
          ctaText: 'Learn More',
          ctaUrl: '#',
        }
      },
      { type: 'features' },
      { type: 'testimonials' },
      { type: 'pricing' },
      { type: 'cta', content: { heading: 'Ready to Get Started?', buttonText: 'Start Free Trial', buttonUrl: '#' } },
    ]),
  },
  {
    id: 'landing-webinar',
    name: 'Webinar Registration',
    description: 'Promote and register attendees for webinars',
    category: 'landing',
    mode: 'landing',
    isPremium: false,
    tags: ['landing', 'webinar', 'event'],
    blocks: createTemplateBlocks([
      { 
        type: 'hero', 
        content: { 
          heading: 'Free Live Training', 
          subheading: 'Join us for an exclusive webinar on [Topic]',
          ctaText: 'Reserve Your Spot',
          ctaUrl: '#',
        }
      },
      { 
        type: 'heading', 
        content: { text: 'What You\'ll Learn', level: 2 },
        styles: { textAlign: 'center' }
      },
      { type: 'list', content: { items: ['Key insight #1', 'Key insight #2', 'Key insight #3'], style: 'bullet' } },
      { 
        type: 'countdown', 
        content: { targetDate: '', style: 'full' }
      },
    ]),
  },
];

// Sales Page Templates
export const SALES_TEMPLATES: ContentTemplate[] = [
  {
    id: 'sales-long-form',
    name: 'Long-Form Sales Page',
    description: 'Comprehensive sales page with all sections',
    category: 'sales',
    mode: 'landing',
    isPremium: true,
    tags: ['sales', 'long-form', 'comprehensive'],
    blocks: createTemplateBlocks([
      { 
        type: 'hero', 
        content: { 
          heading: 'Transform Your Life Today', 
          subheading: 'The complete system that has helped thousands achieve their goals.',
          ctaText: 'Get Started Now',
          ctaUrl: '#',
        }
      },
      { type: 'heading', content: { text: 'The Problem', level: 2 } },
      { type: 'paragraph', content: { text: 'Are you struggling with...' } },
      { type: 'heading', content: { text: 'The Solution', level: 2 } },
      { type: 'features' },
      { type: 'heading', content: { text: 'How It Works', level: 2 } },
      { type: 'list', content: { items: ['Step 1', 'Step 2', 'Step 3'], style: 'ordered' } },
      { type: 'testimonials' },
      { type: 'pricing' },
      { type: 'cta', content: { heading: 'Start Your Journey Today', buttonText: 'Buy Now', buttonUrl: '#' } },
    ]),
  },
  {
    id: 'sales-minimal',
    name: 'Minimal Sales Page',
    description: 'Clean, focused sales page',
    category: 'sales',
    mode: 'landing',
    isPremium: false,
    tags: ['sales', 'minimal', 'clean'],
    blocks: createTemplateBlocks([
      { 
        type: 'hero', 
        content: { 
          heading: 'Simple. Powerful. Effective.', 
          subheading: 'Get results without the complexity.',
          ctaText: 'Get It Now',
          ctaUrl: '#',
        }
      },
      { type: 'features' },
      { type: 'pricing' },
    ]),
  },
];

// Course Lesson Templates
export const COURSE_TEMPLATES: ContentTemplate[] = [
  {
    id: 'lesson-standard',
    name: 'Standard Lesson',
    description: 'Text-based lesson with media support',
    category: 'course',
    mode: 'course',
    isPremium: false,
    tags: ['course', 'lesson', 'standard'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'Lesson Title', level: 1 }, styles: { fontSize: '28px' } },
      { type: 'paragraph', content: { text: 'Lesson introduction and learning objectives...' } },
      { type: 'video', content: { url: '', provider: 'youtube', caption: 'Lesson video' } },
      { type: 'heading', content: { text: 'Key Concepts', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Detailed explanation of key concepts...' } },
      { type: 'heading', content: { text: 'Practice Exercise', level: 2 }, styles: { fontSize: '20px' } },
      { type: 'paragraph', content: { text: 'Complete this exercise to reinforce your learning...' } },
      { type: 'quiz', content: { question: 'What did you learn?', options: ['Option A', 'Option B', 'Option C'], correctAnswer: 0 } },
    ]),
  },
  {
    id: 'lesson-interactive',
    name: 'Interactive Lesson',
    description: 'Lesson with interactive elements',
    category: 'course',
    mode: 'course',
    isPremium: true,
    tags: ['course', 'lesson', 'interactive'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'Interactive Lesson', level: 1 }, styles: { fontSize: '28px' } },
      { type: 'video', content: { url: '', provider: 'youtube' } },
      { type: 'accordion' },
      { type: 'tabs' },
      { type: 'interactive_quiz' },
    ]),
  },
];

// Email Templates
export const EMAIL_TEMPLATES: ContentTemplate[] = [
  {
    id: 'email-newsletter',
    name: 'Newsletter',
    description: 'Regular newsletter format',
    category: 'email',
    mode: 'email',
    isPremium: false,
    tags: ['email', 'newsletter', 'regular'],
    blocks: createTemplateBlocks([
      { type: 'email_header', content: { companyName: 'Your Company', logo: '' } },
      { type: 'email_text', content: { text: 'Hello [First Name],' } },
      { type: 'email_text', content: { text: 'Here\'s what\'s new this week...' } },
      { type: 'email_image', content: { url: 'https://placehold.co/600x300/e2e8f0/64748b?text=Newsletter+Image', alt: 'Newsletter image' } },
      { type: 'email_button', content: { text: 'Read More', url: '#', style: 'primary' } },
      { type: 'email_divider' },
      { type: 'email_footer', content: { companyName: 'Your Company', unsubscribeUrl: '#' } },
    ]),
  },
  {
    id: 'email-welcome',
    name: 'Welcome Email',
    description: 'Onboarding welcome email',
    category: 'email',
    mode: 'email',
    isPremium: false,
    tags: ['email', 'welcome', 'onboarding'],
    blocks: createTemplateBlocks([
      { type: 'email_header', content: { companyName: 'Your Company' } },
      { type: 'email_text', content: { text: 'Welcome to the community!' } },
      { type: 'email_text', content: { text: 'We\'re thrilled to have you here. Here\'s how to get started:' } },
      { type: 'email_button', content: { text: 'Get Started', url: '#', style: 'primary' } },
      { type: 'email_divider' },
      { type: 'email_text', content: { text: 'Questions? Reply to this email anytime.' } },
      { type: 'email_footer', content: { companyName: 'Your Company', unsubscribeUrl: '#' } },
    ]),
  },
  {
    id: 'email-promotional',
    name: 'Promotional Email',
    description: 'Sales and promotional email',
    category: 'email',
    mode: 'email',
    isPremium: false,
    tags: ['email', 'promo', 'sales'],
    blocks: createTemplateBlocks([
      { type: 'email_header', content: { companyName: 'Your Company' } },
      { type: 'email_text', content: { text: 'Special Offer Just For You!' } },
      { type: 'email_image', content: { url: 'https://placehold.co/600x300/e2e8f0/64748b?text=Product+Image', alt: 'Product' } },
      { type: 'email_text', content: { text: 'For a limited time, get 20% off...' } },
      { type: 'email_button', content: { text: 'Shop Now', url: '#', style: 'primary' } },
      { type: 'email_footer', content: { companyName: 'Your Company', unsubscribeUrl: '#' } },
    ]),
  },
];

// Website Page Templates
export const WEBSITE_TEMPLATES: ContentTemplate[] = [
  {
    id: 'website-homepage',
    name: 'Homepage',
    description: 'Company homepage layout',
    category: 'website',
    mode: 'website',
    isPremium: false,
    tags: ['website', 'homepage', 'landing'],
    blocks: createTemplateBlocks([
      { type: 'hero', content: { heading: 'Welcome to Our Company', subheading: 'We help you achieve your goals', ctaText: 'Get Started', ctaUrl: '#' } },
      { type: 'features' },
      { type: 'testimonials' },
      { type: 'cta', content: { heading: 'Ready to Start?', buttonText: 'Contact Us', buttonUrl: '#' } },
    ]),
  },
  {
    id: 'website-about',
    name: 'About Page',
    description: 'Company about page',
    category: 'website',
    mode: 'website',
    isPremium: false,
    tags: ['website', 'about', 'company'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'About Us', level: 1 }, styles: { textAlign: 'center' } },
      { type: 'paragraph', content: { text: 'Our mission is to...' } },
      { type: 'image', content: { url: 'https://placehold.co/800x400/e2e8f0/64748b?text=Team+Photo', alt: 'Our Team' } },
      { type: 'heading', content: { text: 'Our Values', level: 2 } },
      { type: 'features' },
    ]),
  },
  {
    id: 'website-contact',
    name: 'Contact Page',
    description: 'Contact information page',
    category: 'website',
    mode: 'website',
    isPremium: false,
    tags: ['website', 'contact', 'form'],
    blocks: createTemplateBlocks([
      { type: 'heading', content: { text: 'Get In Touch', level: 1 }, styles: { textAlign: 'center' } },
      { type: 'paragraph', content: { text: 'We\'d love to hear from you. Reach out anytime.' } },
      { type: 'lead_form', content: { heading: 'Send us a message', buttonText: 'Send Message' } },
    ]),
  },
];

// All Templates Combined
export const ALL_TEMPLATES: ContentTemplate[] = [
  ...BLOG_TEMPLATES,
  ...LANDING_TEMPLATES,
  ...SALES_TEMPLATES,
  ...COURSE_TEMPLATES,
  ...EMAIL_TEMPLATES,
  ...WEBSITE_TEMPLATES,
];

// Get templates by category
export const getTemplatesByCategory = (category: string): ContentTemplate[] => {
  return ALL_TEMPLATES.filter(t => t.category === category);
};

// Get templates by tags
export const getTemplatesByTags = (tags: string[]): ContentTemplate[] => {
  return ALL_TEMPLATES.filter(t => 
    tags.some(tag => (t.tags || []).includes(tag))
  );
};

// Get template by ID
export const getTemplateById = (id: string): ContentTemplate | undefined => {
  return ALL_TEMPLATES.find(t => t.id === id);
};

// Search templates
export const searchTemplates = (query: string): ContentTemplate[] => {
  const lowerQuery = query.toLowerCase();
  return ALL_TEMPLATES.filter(t => 
    t.name.toLowerCase().includes(lowerQuery) ||
    t.description.toLowerCase().includes(lowerQuery) ||
    (t.tags || []).some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};
