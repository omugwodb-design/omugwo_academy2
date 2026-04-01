import { 
  Type, Image, Video, Quote, LayoutTemplate, 
  List, Code, Table, Plus, Sparkles
} from 'lucide-react';

export type BlogBlockType =
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'video'
  | 'quote'
  | 'callout'
  | 'divider'
  | 'gallery'
  | 'embed'
  | 'table'
  | 'code'
  | 'list'
  | 'button'
  | 'related_posts'
  | 'author_box'
  | 'newsletter_signup'
  | 'interactive_quiz'
  | 'poll'
  | 'countdown';

export interface BlogBlock {
  id: string;
  type: BlogBlockType;
  content: any;
  styles?: {
    backgroundColor?: string;
    textColor?: string;
    padding?: string;
    alignment?: 'left' | 'center' | 'right';
    width?: 'full' | 'contained' | 'narrow';
  };
}

export interface BlogTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: 'article' | 'tutorial' | 'story' | 'listicle' | 'review' | 'news';
  blocks: BlogBlock[];
}

export const BLOG_TEMPLATES: BlogTemplate[] = [
  {
    id: 'standard-article',
    name: 'Standard Article',
    description: 'Classic blog post layout with featured image and clean typography',
    thumbnail: '/images/templates/standard-article.svg',
    category: 'article',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: 'Your Article Title' }, styles: { alignment: 'center' } },
      { id: '2', type: 'image', content: { url: '', alt: 'Featured image', caption: '' }, styles: { width: 'full' } },
      { id: '3', type: 'paragraph', content: { text: 'Start your article with an engaging introduction...' } },
      { id: '4', type: 'heading', content: { level: 2, text: 'First Section' } },
      { id: '5', type: 'paragraph', content: { text: 'Add your content here...' } },
    ]
  },
  {
    id: 'tutorial-guide',
    name: 'Tutorial Guide',
    description: 'Step-by-step tutorial with numbered sections and callouts',
    thumbnail: '/images/templates/tutorial.svg',
    category: 'tutorial',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: 'How to [Achieve Goal]' }, styles: { alignment: 'center' } },
      { id: '2', type: 'callout', content: { type: 'info', title: 'What you\'ll learn', text: 'List the key outcomes of this tutorial...' } },
      { id: '3', type: 'heading', content: { level: 2, text: 'Step 1: Getting Started' } },
      { id: '4', type: 'paragraph', content: { text: 'Explain the first step...' } },
      { id: '5', type: 'image', content: { url: '', alt: 'Step 1 screenshot' } },
      { id: '6', type: 'callout', content: { type: 'tip', title: 'Pro Tip', text: 'Add helpful tips throughout...' } },
    ]
  },
  {
    id: 'story-format',
    name: 'Story Format',
    description: 'Narrative storytelling with quotes and immersive imagery',
    thumbnail: '/images/templates/story.svg',
    category: 'story',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: 'Your Story Title' }, styles: { alignment: 'center' } },
      { id: '2', type: 'quote', content: { text: 'A compelling opening quote...', author: 'Author Name' }, styles: { alignment: 'center' } },
      { id: '3', type: 'paragraph', content: { text: 'Begin your story...' } },
      { id: '4', type: 'image', content: { url: '', alt: 'Story image', caption: 'Caption your images' } },
      { id: '5', type: 'paragraph', content: { text: 'Continue the narrative...' } },
    ]
  },
  {
    id: 'listicle',
    name: 'Listicle',
    description: 'Numbered or bulleted list format with visual elements',
    thumbnail: '/images/templates/listicle.svg',
    category: 'listicle',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: '10 [Things] You Need to Know' }, styles: { alignment: 'center' } },
      { id: '2', type: 'paragraph', content: { text: 'Introduction to the list...' } },
      { id: '3', type: 'heading', content: { level: 2, text: '1. First Item' } },
      { id: '4', type: 'paragraph', content: { text: 'Description...' } },
      { id: '5', type: 'image', content: { url: '', alt: 'Visual for item 1' } },
      { id: '6', type: 'heading', content: { level: 2, text: '2. Second Item' } },
      { id: '7', type: 'paragraph', content: { text: 'Description...' } },
    ]
  },
  {
    id: 'video-featured',
    name: 'Video Featured',
    description: 'Video-centric post with supporting text content',
    thumbnail: '/images/templates/video.svg',
    category: 'tutorial',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: 'Video Title' }, styles: { alignment: 'center' } },
      { id: '2', type: 'video', content: { url: '', provider: 'youtube', caption: '' }, styles: { width: 'full' } },
      { id: '3', type: 'paragraph', content: { text: 'Video description and context...' } },
      { id: '4', type: 'callout', content: { type: 'info', title: 'Key Takeaways', text: 'Summary of video points...' } },
    ]
  },
  {
    id: 'interactive-lesson',
    name: 'Interactive Lesson',
    description: 'Educational content with quizzes and interactive elements',
    thumbnail: '/images/templates/lesson.svg',
    category: 'tutorial',
    blocks: [
      { id: '1', type: 'heading', content: { level: 1, text: 'Lesson Title' }, styles: { alignment: 'center' } },
      { id: '2', type: 'callout', content: { type: 'learning', title: 'Learning Objectives', text: 'What you will learn...' } },
      { id: '3', type: 'paragraph', content: { text: 'Lesson introduction...' } },
      { id: '4', type: 'heading', content: { level: 2, text: 'Concept Explanation' } },
      { id: '5', type: 'paragraph', content: { text: 'Explain the concept...' } },
      { id: '6', type: 'interactive_quiz', content: { question: 'Test your understanding', options: ['Option A', 'Option B', 'Option C'], correctAnswer: 0, explanation: 'Explanation of the correct answer...' } },
      { id: '7', type: 'heading', content: { level: 2, text: 'Practice Exercise' } },
      { id: '8', type: 'paragraph', content: { text: 'Hands-on practice...' } },
    ]
  }
];

export const BLOCK_MENU = [
  { category: 'Basic', items: [
    { type: 'heading', label: 'Heading', icon: Type },
    { type: 'paragraph', label: 'Paragraph', icon: Type },
    { type: 'image', label: 'Image', icon: Image },
    { type: 'video', label: 'Video', icon: Video },
    { type: 'divider', label: 'Divider', icon: Plus },
  ]},
  { category: 'Content', items: [
    { type: 'quote', label: 'Quote', icon: Quote },
    { type: 'callout', label: 'Callout Box', icon: LayoutTemplate },
    { type: 'list', label: 'List', icon: List },
    { type: 'table', label: 'Table', icon: Table },
    { type: 'code', label: 'Code Block', icon: Code },
  ]},
  { category: 'Interactive', items: [
    { type: 'button', label: 'CTA Button', icon: Plus },
    { type: 'interactive_quiz', label: 'Quiz', icon: Sparkles },
    { type: 'poll', label: 'Poll', icon: List },
    { type: 'countdown', label: 'Countdown', icon: Plus },
  ]},
  { category: 'Blog Elements', items: [
    { type: 'author_box', label: 'Author Box', icon: Type },
    { type: 'related_posts', label: 'Related Posts', icon: LayoutTemplate },
    { type: 'newsletter_signup', label: 'Newsletter', icon: LayoutTemplate },
    { type: 'gallery', label: 'Gallery', icon: Image },
    { type: 'embed', label: 'Embed', icon: Code },
  ]},
];
