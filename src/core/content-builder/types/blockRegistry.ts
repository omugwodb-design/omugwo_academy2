/**
 * Block Registry - Default configurations for all block types
 * Used when adding new blocks to the builder
 */

import type { 
  UnifiedBlock, 
  UnifiedBlockType, 
  BlockContent, 
  BlockStyles, 
  BlockRegistryEntry, 
  BlockProperty,
  BuilderMode 
} from './blocks';

// Generate unique ID
export const generateId = (): string => {
  return 'block_' + Math.random().toString(36).substring(2, 11);
};

// Default styles for different block categories
const defaultTextStyles: Partial<BlockStyles> = {
  textColor: '#1f2937',
  padding: { top: 8, bottom: 8, left: 0, right: 0 },
};

const defaultLayoutStyles: Partial<BlockStyles> = {
  padding: { top: 24, bottom: 24, left: 24, right: 24 },
  width: 'full',
};

const defaultButtonStyles: Partial<BlockStyles> = {
  padding: { top: 12, bottom: 12, left: 24, right: 24 },
  borderRadius: 8,
};

// Block Registry Entries
export const BLOCK_REGISTRY: Record<UnifiedBlockType, BlockRegistryEntry> = {
  // Layout Blocks
  hero: {
    type: 'hero',
    category: 'layout',
    label: 'Hero Section',
    description: 'Large banner with heading, subheading, and CTA',
    icon: 'hero',
    defaultContent: {
      heading: 'Build Something Amazing',
      subheading: 'Create beautiful content with our powerful builder',
      ctaText: 'Get Started',
      ctaUrl: '#',
      backgroundImage: '',
    },
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 80, bottom: 80, left: 24, right: 24 },
      backgroundColor: '#111827',
      textAlign: 'center',
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: false,

    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'heading', type: 'text', label: 'Heading', default: 'Build Something Amazing' },
      { name: 'subheading', type: 'textarea', label: 'Subheading', default: 'Create beautiful content' },
      { name: 'ctaText', type: 'text', label: 'Button Text', default: 'Get Started' },
      { name: 'ctaUrl', type: 'url', label: 'Button URL', default: '#' },
      { name: 'backgroundImage', type: 'image', label: 'Background Image' },
    ],
  },

  features: {
    type: 'features',
    category: 'layout',
    label: 'Features Grid',
    description: 'Display features in a grid layout',
    icon: 'grid',
    defaultContent: {},
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 64, bottom: 64, left: 24, right: 24 },
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: true,

    maxItems: 6,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'columns', type: 'number', label: 'Columns', default: 3 },
    ],
  },

  testimonials: {
    type: 'testimonials',
    category: 'layout',
    label: 'Testimonials',
    description: 'Customer testimonials with ratings',
    icon: 'quote',
    defaultContent: {},
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 64, bottom: 64, left: 24, right: 24 },
      backgroundColor: '#f9fafb',
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: true,

    maxItems: 6,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'columns', type: 'number', label: 'Columns', default: 2 },
    ],
  },

  pricing: {
    type: 'pricing',
    category: 'layout',
    label: 'Pricing Table',
    description: 'Pricing plans comparison',
    icon: 'dollar',
    defaultContent: {},
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 64, bottom: 64, left: 24, right: 24 },
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: true,

    maxItems: 4,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'columns', type: 'number', label: 'Columns', default: 3 },
    ],
  },

  cta: {
    type: 'cta',
    category: 'layout',
    label: 'Call to Action',
    description: 'Simple call-to-action section',
    icon: 'mouse-pointer',
    defaultContent: {
      heading: 'Ready to Get Started?',
      buttonText: 'Sign Up Now',
      buttonUrl: '#',
    },
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 48, bottom: 48, left: 24, right: 24 },
      backgroundColor: '#eff6ff',
      textAlign: 'center',
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: false,

    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'heading', type: 'text', label: 'Heading', default: 'Ready to Get Started?' },
      { name: 'buttonText', type: 'text', label: 'Button Text', default: 'Sign Up Now' },
      { name: 'buttonUrl', type: 'url', label: 'Button URL', default: '#' },
    ],
  },

  grid: {
    type: 'grid',
    category: 'layout',
    label: 'Grid Layout',
    description: 'Flexible grid container',
    icon: 'grid',
    defaultContent: {},
    defaultStyles: {
      display: 'grid',
      gap: 16,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: true,
    editableInline: false,
    properties: [],
  },

  columns: {
    type: 'columns',
    category: 'layout',
    label: 'Columns',
    description: 'Multi-column layout',
    icon: 'columns',
    defaultContent: {
      columnCount: 2,
    },
    defaultStyles: {
      display: 'flex',
      gap: 24,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: true,
    editableInline: false,
    properties: [
      { name: 'columnCount', type: 'number', label: 'Columns', default: 2 },
    ],
  },

  divider: {
    type: 'divider',
    category: 'layout',
    label: 'Divider',
    description: 'Horizontal separator line',
    icon: 'minus',
    defaultContent: {},
    defaultStyles: {
      borderWidth: 1,
      borderColor: '#e5e7eb',
      margin: { top: 24, bottom: 24, left: 0, right: 0 },
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  spacer: {
    type: 'spacer',
    category: 'layout',
    label: 'Spacer',
    description: 'Add vertical space',
    icon: 'spacer',
    defaultContent: {
      height: '40px',
    },
    defaultStyles: {},
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'height', type: 'text', label: 'Height', default: '40px' },
    ],
  },

  container: {
    type: 'container',
    category: 'layout',
    label: 'Container',
    description: 'Group content together',
    icon: 'box',
    defaultContent: {},
    defaultStyles: {
      padding: { top: 16, bottom: 16, left: 16, right: 16 },
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: true,
    editableInline: false,
    properties: [],
  },

  // Content Blocks
  heading: {
    type: 'heading',
    category: 'content',
    label: 'Heading',
    description: 'Section titles and headers',
    icon: 'type',
    defaultContent: {
      text: 'Heading',
      level: 2,
    },
    defaultStyles: {
      ...defaultTextStyles,
      fontWeight: 'bold',
      fontSize: '24px',
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: true,
    properties: [
      { name: 'text', type: 'text', label: 'Text', default: 'Heading' },
      { name: 'level', type: 'select', label: 'Level', default: 2, options: ['1', '2', '3', '4', '5', '6'] },
    ],
  },

  paragraph: {
    type: 'paragraph',
    category: 'content',
    label: 'Paragraph',
    description: 'Text content blocks',
    icon: 'file-text',
    defaultContent: {
      text: 'Start typing your content here...',
    },
    defaultStyles: {
      ...defaultTextStyles,
      lineHeight: 1.6,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: true,
    properties: [
      { name: 'text', type: 'textarea', label: 'Text', default: 'Start typing...' },
    ],
  },

  image: {
    type: 'image',
    category: 'content',
    label: 'Image',
    description: 'Single images with captions',
    icon: 'image',
    defaultContent: {
      url: 'https://placehold.co/800x400/e2e8f0/64748b?text=Image',
      alt: 'Image description',
      caption: '',
    },
    defaultStyles: {
      width: 'full',
      borderRadius: 8,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'url', type: 'image', label: 'Image URL', required: true },
      { name: 'alt', type: 'text', label: 'Alt Text' },
      { name: 'caption', type: 'text', label: 'Caption' },
    ],
  },

  video: {
    type: 'video',
    category: 'content',
    label: 'Video',
    description: 'Embedded videos',
    icon: 'video',
    defaultContent: {
      url: '',
      provider: 'youtube',
      caption: '',
    },
    defaultStyles: {
      width: 'full',
      borderRadius: 8,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'url', type: 'url', label: 'Video URL', required: true },
      { name: 'caption', type: 'text', label: 'Caption' },
    ],
  },

  gallery: {
    type: 'gallery',
    category: 'content',
    label: 'Gallery',
    description: 'Image gallery grid',
    icon: 'grid',
    defaultContent: {},
    defaultStyles: {
      display: 'grid',
      gap: 16,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: true,
    maxItems: 12,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  quote: {
    type: 'quote',
    category: 'content',
    label: 'Quote',
    description: 'Blockquote with author',
    icon: 'quote',
    defaultContent: {
      text: 'Quote text goes here...',
      author: 'Author Name',
    },
    defaultStyles: {
      padding: { top: 16, bottom: 16, left: 24, right: 0 },
      borderStyle: 'solid',
      borderColor: '#3b82f6',
      borderWidth: 0,
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'textarea', label: 'Quote', default: 'Quote text...' },
      { name: 'author', type: 'text', label: 'Author' },
    ],
  },

  list: {
    type: 'list',
    category: 'content',
    label: 'List',
    description: 'Bulleted or numbered list',
    icon: 'list',
    defaultContent: {
      items: ['Item 1', 'Item 2', 'Item 3'],
      style: 'bullet',
    },
    defaultStyles: {
      padding: { top: 8, bottom: 8, left: 24, right: 0 },
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'items', type: 'array', label: 'Items' },
      { name: 'style', type: 'select', label: 'Style', default: 'bullet', options: ['bullet', 'ordered', 'none'] },
    ],
  },

  table: {
    type: 'table',
    category: 'content',
    label: 'Table',
    description: 'Data table',
    icon: 'table',
    defaultContent: {
      headers: ['Column 1', 'Column 2', 'Column 3'],
      rows: [
        ['Row 1 Col 1', 'Row 1 Col 2', 'Row 1 Col 3'],
        ['Row 2 Col 1', 'Row 2 Col 2', 'Row 2 Col 3'],
      ],
    },
    defaultStyles: {
      width: 'full',
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  code: {
    type: 'code',
    category: 'content',
    label: 'Code Block',
    description: 'Syntax-highlighted code',
    icon: 'code',
    defaultContent: {
      code: '// Your code here',
      language: 'javascript',
    },
    defaultStyles: {
      padding: { top: 16, bottom: 16, left: 16, right: 16 },
      backgroundColor: '#1f2937',
      borderRadius: 8,
    },
    allowedModes: ['website', 'course', 'blog', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'code', type: 'textarea', label: 'Code' },
      { name: 'language', type: 'select', label: 'Language', default: 'javascript', options: ['javascript', 'typescript', 'python', 'html', 'css', 'json'] },
    ],
  },

  embed: {
    type: 'embed',
    category: 'content',
    label: 'Embed',
    description: 'Custom embed code',
    icon: 'code',
    defaultContent: {
      embedCode: '',
    },
    defaultStyles: {},
    allowedModes: ['website', 'course', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'embedCode', type: 'textarea', label: 'Embed Code' },
    ],
  },

  file: {
    type: 'file',
    category: 'content',
    label: 'File',
    description: 'Downloadable file',
    icon: 'file',
    defaultContent: {
      url: '',
      name: 'Download File',
    },
    defaultStyles: {},
    allowedModes: ['website', 'course', 'blog', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'url', type: 'url', label: 'File URL', required: true },
      { name: 'name', type: 'text', label: 'Display Name' },
    ],
  },

  audio: {
    type: 'audio',
    category: 'content',
    label: 'Audio',
    description: 'Audio player',
    icon: 'audio',
    defaultContent: {
      url: '',
      caption: '',
    },
    defaultStyles: {
      width: 'full',
    },
    allowedModes: ['website', 'course', 'blog', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'url', type: 'url', label: 'Audio URL', required: true },
      { name: 'caption', type: 'text', label: 'Caption' },
    ],
  },

  button: {
    type: 'button',
    category: 'content',
    label: 'Button',
    description: 'Clickable action button',
    icon: 'mouse-pointer',
    defaultContent: {
      text: 'Click Here',
      url: '#',
      style: 'primary',
      target: '_self',
    },
    defaultStyles: {
      ...defaultButtonStyles,
      textAlign: 'center',
    },
    allowedModes: ['website', 'course', 'blog', 'landing', 'email', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'text', label: 'Button Text', default: 'Click Here' },
      { name: 'url', type: 'url', label: 'URL', default: '#' },
      { name: 'style', type: 'select', label: 'Style', default: 'primary', options: ['primary', 'secondary', 'outline', 'ghost'] },
      { name: 'target', type: 'select', label: 'Target', default: '_self', options: ['_self', '_blank'] },
    ],
  },

  // Interactive Blocks
  hotspot: {
    type: 'hotspot',
    category: 'interactive',
    label: 'Hotspot Image',
    description: 'Interactive image hotspots',
    icon: 'target',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 20,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  flip_card: {
    type: 'flip_card',
    category: 'interactive',
    label: 'Flip Card',
    description: 'Interactive flip cards',
    icon: 'flip',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 12,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  tabs: {
    type: 'tabs',
    category: 'interactive',
    label: 'Tabs',
    description: 'Tabbed content',
    icon: 'tabs',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course', 'blog'],

    isMultiItem: true,
    maxItems: 6,
    hasChildren: true,
    editableInline: false,
    properties: [],
  },

  accordion: {
    type: 'accordion',
    category: 'interactive',
    label: 'Accordion',
    description: 'Expandable content sections',
    icon: 'chevron',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course', 'blog'],

    isMultiItem: true,
    maxItems: 10,
    hasChildren: true,
    editableInline: false,
    properties: [],
  },

  quiz: {
    type: 'quiz',
    category: 'interactive',
    label: 'Quiz',
    description: 'Multiple choice quiz',
    icon: 'check-square',
    defaultContent: {
      question: 'Question text?',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctAnswer: 0,
    },
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  poll: {
    type: 'poll',
    category: 'interactive',
    label: 'Poll',
    description: 'Interactive poll',
    icon: 'bar-chart',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 6,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  scenario: {
    type: 'scenario',
    category: 'interactive',
    label: 'Scenario',
    description: 'Branching scenario',
    icon: 'git-branch',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 20,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  timeline: {
    type: 'timeline',
    category: 'interactive',
    label: 'Timeline',
    description: 'Interactive timeline',
    icon: 'clock',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course', 'blog'],
    isMultiItem: true,
    maxItems: 20,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title', default: 'Timeline' },
      { name: 'subtitle', type: 'text', label: 'Subtitle' },
    ],
  },


  step_flow: {
    type: 'step_flow',
    category: 'interactive',
    label: 'Step Flow',
    description: 'Step-by-step process',
    icon: 'git-branch',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 10,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  progress_tracker: {
    type: 'progress_tracker',
    category: 'interactive',
    label: 'Progress Tracker',
    description: 'Visual progress indicator',
    icon: 'activity',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  bento_grid: {
    type: 'bento_grid',
    category: 'layout',
    label: 'Bento Grid',
    description: 'Modern Bento-style feature grid',
    icon: 'grid',
    defaultContent: {
      title: 'Premium Features',
      subtitle: 'Experience excellence in every detail',
    },
    defaultStyles: {
      padding: { top: 64, bottom: 64, left: 24, right: 24 },
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: true,
    maxItems: 12,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title' },
      { name: 'subtitle', type: 'text', label: 'Subtitle' },
    ],
  },

  comparison: {
    type: 'comparison',
    category: 'marketing',
    label: 'Comparison Table',
    description: 'Detailed feature or product comparison',
    icon: 'columns',
    defaultContent: {
      title: 'Compare Plans',
      subtitle: 'Choose the best option for your needs',
    },
    defaultStyles: {
      padding: { top: 64, bottom: 64, left: 24, right: 24 },
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: true,
    maxItems: 4,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title' },
      { name: 'subtitle', type: 'text', label: 'Subtitle' },
    ],
  },

  map: {
    type: 'map',
    category: 'layout',
    label: 'Location Map',
    description: 'Interactive Google Maps location',
    icon: 'map',
    defaultContent: {
      title: 'Our Location',
      address: 'Lagos, Nigeria',
    },
    defaultStyles: {
      padding: { top: 48, bottom: 48, left: 24, right: 24 },
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title' },
      { name: 'address', type: 'text', label: 'Address' },
    ],
  },


  interactive_quiz: {
    type: 'interactive_quiz',
    category: 'interactive',
    label: 'Interactive Quiz',
    description: 'Advanced interactive quiz',
    icon: 'check-square',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['course'],
    isMultiItem: true,
    maxItems: 20,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  // Marketing Blocks
  lead_form: {
    type: 'lead_form',
    category: 'marketing',
    label: 'Lead Form',
    description: 'Email capture form',
    icon: 'mail',
    defaultContent: {
      heading: 'Subscribe to our newsletter',
      buttonText: 'Subscribe',
    },
    defaultStyles: {
      padding: { top: 32, bottom: 32, left: 24, right: 24 },
      backgroundColor: '#f9fafb',
      borderRadius: 8,
    },
    allowedModes: ['website', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'heading', type: 'text', label: 'Heading' },
      { name: 'buttonText', type: 'text', label: 'Button Text', default: 'Subscribe' },
    ],
  },

  countdown: {
    type: 'countdown',
    category: 'marketing',
    label: 'Countdown Timer',
    description: 'Event countdown',
    icon: 'clock',
    defaultContent: {
      targetDate: '',
      style: 'compact',
    },
    defaultStyles: {
      textAlign: 'center',
    },
    allowedModes: ['website', 'blog', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'targetDate', type: 'text', label: 'Target Date' },
      { name: 'style', type: 'select', label: 'Style', default: 'compact', options: ['compact', 'full'] },
    ],
  },

  social_proof: {
    type: 'social_proof',
    category: 'marketing',
    label: 'Social Proof',
    description: 'Trust indicators',
    icon: 'users',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['website', 'landing', 'funnel'],
    isMultiItem: true,
    maxItems: 10,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  trust_badges: {
    type: 'trust_badges',
    category: 'marketing',
    label: 'Trust Badges',
    description: 'Security and trust badges',
    icon: 'shield',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['website', 'landing', 'funnel'],
    isMultiItem: true,
    maxItems: 6,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  exit_intent: {
    type: 'exit_intent',
    category: 'marketing',
    label: 'Exit Intent Popup',
    description: 'Exit-intent popup',
    icon: 'x',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  announcement_bar: {
    type: 'announcement_bar',
    category: 'marketing',
    label: 'Announcement Bar',
    description: 'Top announcement banner',
    icon: 'alert',
    defaultContent: {
      text: '🎉 Special offer! Get 20% off today.',
      link: '#',
    },
    defaultStyles: {
      padding: { top: 12, bottom: 12, left: 16, right: 16 },
      backgroundColor: '#3b82f6',
      textColor: '#ffffff',
      textAlign: 'center',
    },
    allowedModes: ['website', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'text', label: 'Text' },
      { name: 'link', type: 'url', label: 'Link' },
    ],
  },

  popup: {
    type: 'popup',
    category: 'marketing',
    label: 'Popup',
    description: 'Modal popup',
    icon: 'maximize',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['website', 'landing', 'funnel'],
    isMultiItem: false,
    hasChildren: true,
    editableInline: false,
    properties: [],
  },

  author_box: {
    type: 'author_box',
    category: 'marketing',
    label: 'Author Box',
    description: 'Author bio section',
    icon: 'user',
    defaultContent: {
      name: 'Author Name',
      bio: 'Author bio goes here...',
      avatar: '',
    },
    defaultStyles: {
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      backgroundColor: '#f9fafb',
      borderRadius: 8,
    },
    allowedModes: ['blog'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'name', type: 'text', label: 'Name' },
      { name: 'bio', type: 'textarea', label: 'Bio' },
      { name: 'avatar', type: 'image', label: 'Avatar' },
    ],
  },

  related_posts: {
    type: 'related_posts',
    category: 'marketing',
    label: 'Related Posts',
    description: 'Related posts suggestions',
    icon: 'file-text',
    defaultContent: {
      heading: 'Related Posts',
      count: 3,
    },
    defaultStyles: {},
    allowedModes: ['blog'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'heading', type: 'text', label: 'Heading', default: 'Related Posts' },
      { name: 'count', type: 'number', label: 'Count', default: 3 },
    ],
  },

  newsletter_signup: {
    type: 'newsletter_signup',
    category: 'marketing',
    label: 'Newsletter Signup',
    description: 'Newsletter subscription form',
    icon: 'mail',
    defaultContent: {
      heading: 'Subscribe to our newsletter',
      subheading: 'Get the latest updates delivered to your inbox',
      buttonText: 'Subscribe',
    },
    defaultStyles: {
      padding: { top: 32, bottom: 32, left: 24, right: 24 },
      backgroundColor: '#f9fafb',
      borderRadius: 8,
      textAlign: 'center',
    },
    allowedModes: ['blog'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'heading', type: 'text', label: 'Heading' },
      { name: 'subheading', type: 'textarea', label: 'Subheading' },
      { name: 'buttonText', type: 'text', label: 'Button Text', default: 'Subscribe' },
    ],
  },

  // Email Blocks
  email_header: {
    type: 'email_header',
    category: 'email',
    label: 'Email Header',
    description: 'Email header section',
    icon: 'header',
    defaultContent: {
      logo: '',
      companyName: 'Company Name',
    },
    defaultStyles: {
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      textAlign: 'center',
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'logo', type: 'image', label: 'Logo' },
      { name: 'companyName', type: 'text', label: 'Company Name' },
    ],
  },

  email_body: {
    type: 'email_body',
    category: 'email',
    label: 'Email Body',
    description: 'Main email content',
    icon: 'file-text',
    defaultContent: {
      text: 'Email content goes here...',
    },
    defaultStyles: {
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'textarea', label: 'Content' },
    ],
  },

  email_button: {
    type: 'email_button',
    category: 'email',
    label: 'Email Button',
    description: 'Email-safe button',
    icon: 'mouse-pointer',
    defaultContent: {
      text: 'Click Here',
      url: '#',
    },
    defaultStyles: {
      textAlign: 'center',
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'text', label: 'Button Text' },
      { name: 'url', type: 'url', label: 'URL' },
    ],
  },

  email_divider: {
    type: 'email_divider',
    category: 'email',
    label: 'Email Divider',
    description: 'Email-safe divider',
    icon: 'minus',
    defaultContent: {},
    defaultStyles: {
      margin: { top: 24, bottom: 24, left: 0, right: 0 },
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  email_social: {
    type: 'email_social',
    category: 'email',
    label: 'Email Social Links',
    description: 'Social media links',
    icon: 'share',
    defaultContent: {},
    defaultStyles: {
      textAlign: 'center',
    },
    allowedModes: ['email'],
    isMultiItem: true,
    maxItems: 6,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  email_footer: {
    type: 'email_footer',
    category: 'email',
    label: 'Email Footer',
    description: 'Email footer section',
    icon: 'footer',
    defaultContent: {
      companyName: 'Company Name',
      address: '',
      unsubscribeUrl: '#',
    },
    defaultStyles: {
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
      textAlign: 'center',
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'companyName', type: 'text', label: 'Company Name' },
      { name: 'address', type: 'text', label: 'Address' },
      { name: 'unsubscribeUrl', type: 'url', label: 'Unsubscribe URL' },
    ],
  },

  email_image: {
    type: 'email_image',
    category: 'email',
    label: 'Email Image',
    description: 'Email-safe image',
    icon: 'image',
    defaultContent: {
      url: 'https://placehold.co/600x300/e2e8f0/64748b?text=Image',
      alt: 'Image',
    },
    defaultStyles: {
      textAlign: 'center',
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'url', type: 'image', label: 'Image URL', required: true },
      { name: 'alt', type: 'text', label: 'Alt Text' },
    ],
  },

  email_text: {
    type: 'email_text',
    category: 'email',
    label: 'Email Text',
    description: 'Email-safe text block',
    icon: 'type',
    defaultContent: {
      text: 'Text content here...',
    },
    defaultStyles: {
      padding: { top: 8, bottom: 8, left: 0, right: 0 },
    },
    allowedModes: ['email'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'text', type: 'textarea', label: 'Text' },
    ],
  },

  // Advanced Blog Blocks
  table_of_contents: {
    type: 'table_of_contents',
    category: 'interactive',
    label: 'Table of Contents',
    description: 'Automatic list of page sections',
    icon: 'list',
    defaultContent: {
      items: [],
    },
    defaultStyles: {},
    allowedModes: ['blog', 'course'],
    isMultiItem: true,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  reading_progress: {
    type: 'reading_progress',
    category: 'interactive',
    label: 'Reading Progress Bar',
    description: 'Visual indicator of scroll progress',
    icon: 'activity',
    defaultContent: {},
    defaultStyles: {},
    allowedModes: ['blog'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [],
  },

  author_profile: {
    type: 'author_profile',
    category: 'content',
    label: 'Author Profile',
    description: 'Detailed author biography section',
    icon: 'user',
    defaultContent: {
      name: '',
      bio: '',
      avatar: '',
    },
    defaultStyles: {},
    allowedModes: ['blog'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'name', type: 'text', label: 'Name' },
      { name: 'bio', type: 'textarea', label: 'Biography' },
      { name: 'avatar', type: 'image', label: 'Avatar URL' },
    ],
  },

  breadcrumb: {
    type: 'breadcrumb',
    category: 'content',
    label: 'Breadcrumb',
    description: 'Navigation breadcrumbs',
    icon: 'chevron-right',
    defaultContent: {
      current: '',
    },
    defaultStyles: {},
    allowedModes: ['website', 'blog', 'course'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'current', type: 'text', label: 'Current Page Name' },
    ],
  },

  pro_tip: {
    type: 'pro_tip',
    category: 'content',
    label: 'Pro Tip',
    description: 'Highlighted tip or callout',
    icon: 'lightbulb',
    defaultContent: {
      title: 'Pro Tip',
      content: '',
    },
    defaultStyles: {},
    allowedModes: ['blog', 'course'],
    isMultiItem: false,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title' },
      { name: 'content', type: 'textarea', label: 'Content' },
    ],
  },
  
  checklist: {
    type: 'checklist',
    category: 'content',
    label: 'Checklist',
    description: 'Task list with completion status',
    icon: 'check-square',
    defaultContent: {
      title: 'Action Items',
      items: [
        { text: 'Item 1', checked: false },
        { text: 'Item 2', checked: false }
      ],
    },
    defaultStyles: {
      ...defaultLayoutStyles,
      padding: { top: 24, bottom: 24, left: 24, right: 24 },
    },
    allowedModes: ['blog', 'course'],
    isMultiItem: true,
    hasChildren: false,
    editableInline: false,
    properties: [
      { name: 'title', type: 'text', label: 'Title', default: 'Action Items' },
    ],
  },
};

// Helper function to create a new block from registry
export function createBlock(type: UnifiedBlockType, overrides?: Partial<UnifiedBlock>): UnifiedBlock {
  const registry = BLOCK_REGISTRY[type];
  if (!registry) {
    throw new Error(`Unknown block type: ${type}`);
  }

  const block: UnifiedBlock = {
    id: generateId(),
    type,
    content: { ...registry.defaultContent, ...overrides?.content },
    styles: { ...registry.defaultStyles, ...overrides?.styles },
    meta: {
      locked: false,
      visible: true,
      collapsed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    ...overrides,
  };

  // Add default items for multi-item blocks
  if (registry.isMultiItem) {
    (block as any).items = [];
    (block as any).layout = {
      columns: 3,
      spacing: 'normal',
      alignment: 'center',
      distribution: 'equal',
    };
  }

  // Add default children for blocks with children
  if (registry.hasChildren) {
    block.children = [];
  }

  return block;
}

// Get block registry entry
export function getBlockConfig(type: UnifiedBlockType): BlockRegistryEntry | undefined {
  return BLOCK_REGISTRY[type];
}

// Get all blocks for a mode
export function getBlocksForMode(mode: BuilderMode): BlockRegistryEntry[] {
  return Object.values(BLOCK_REGISTRY).filter(entry => 
    entry.allowedModes.includes(mode)
  );
}

// Get blocks by category
export function getBlocksByCategory(category: BlockRegistryEntry['category']): BlockRegistryEntry[] {
  return Object.values(BLOCK_REGISTRY).filter(entry => 
    entry.category === category
  );
}
