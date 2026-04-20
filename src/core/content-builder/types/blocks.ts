/**
 * Unified Content Builder Types
 * Core type definitions for the unified block system
 */

// Builder Context Modes
export type BuilderMode = 
  | 'website'    // Full blocks, site-wide templates
  | 'course'     // Interactive blocks, lesson templates
  | 'blog'       // Content blocks, article templates
  | 'landing'    // Marketing blocks, conversion templates
  | 'email'      // Email-safe blocks only, responsive templates
  | 'funnel';    // Landing pages + email sequences

export type ContentType = 
  | 'page' 
  | 'lesson' 
  | 'post' 
  | 'email' 
  | 'funnel_step'
  | 'template';

// Unified Block Types - All available blocks across the platform
export type UnifiedBlockType =
  // Layout Blocks (from Website Builder)
  | 'hero'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'cta'
  | 'grid'
  | 'columns'
  | 'divider'
  | 'spacer'
  | 'container'
  
  // Content Blocks (from Blog + Content)
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'video'
  | 'gallery'
  | 'quote'
  | 'list'
  | 'table'
  | 'code'
  | 'embed'
  | 'file'
  | 'audio'
  
  // Interactive Blocks (from Lesson Builder)
  | 'hotspot'
  | 'flip_card'
  | 'tabs'
  | 'accordion'
  | 'quiz'
  | 'poll'
  | 'scenario'
  | 'timeline'
  | 'step_flow'
  | 'progress_tracker'
  | 'interactive_quiz'
  | 'bento_grid'
  | 'comparison'
  | 'map'

  
  // Marketing Blocks
  | 'lead_form'
  | 'countdown'
  | 'social_proof'
  | 'trust_badges'
  | 'exit_intent'
  | 'announcement_bar'
  | 'popup'
  | 'author_box'
  | 'related_posts'
  | 'newsletter_signup'
  
  // Email-Safe Blocks (subset for email builder)
  | 'email_header'
  | 'email_body'
  | 'email_button'
  | 'email_divider'
  | 'email_social'
  | 'email_footer'
  | 'email_image'
  | 'email_text'
  // Button moved from interactive to marketing
  | 'button'
  
  // Advanced Blog Content
  | 'table_of_contents'
  | 'reading_progress'
  | 'author_profile'
  | 'breadcrumb'
  | 'pro_tip'
  | 'checklist';

// Block availability by mode
export const BLOCKS_BY_MODE: Record<BuilderMode, UnifiedBlockType[]> = {
  website: [
    'hero', 'features', 'testimonials', 'pricing', 'cta', 'grid', 'columns', 'divider', 'spacer', 'container',
    'heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'table', 'code', 'embed', 'file', 'audio',
    'button', 'lead_form', 'countdown', 'social_proof', 'trust_badges', 'announcement_bar', 'popup'
  ],
  course: [
    'heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'table', 'code', 'embed', 'file', 'audio',
    'hotspot', 'flip_card', 'tabs', 'accordion', 'quiz', 'poll', 'scenario', 'timeline', 'step_flow', 'progress_tracker',
    'interactive_quiz', 'button', 'countdown', 'divider', 'spacer', 'checklist'
  ],
  blog: [
    'hero', 'features', 'testimonials', 'pricing', 'cta', 'grid', 'columns', 'divider', 'spacer', 'container',
    'heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'table', 'code', 'embed', 'file', 'audio',
    'button', 'author_box', 'related_posts', 'newsletter_signup', 'divider', 'spacer', 'countdown',
    'timeline', 'tabs', 'accordion', 'bento_grid', 'comparison', 'map', 'social_proof', 'trust_badges',
    'table_of_contents', 'reading_progress', 'author_profile', 'breadcrumb', 'pro_tip', 'checklist'
  ],
  landing: [
    'hero', 'features', 'testimonials', 'pricing', 'cta', 'grid', 'columns', 'divider', 'spacer',
    'heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'button',
    'lead_form', 'countdown', 'social_proof', 'trust_badges', 'exit_intent', 'announcement_bar', 'popup'
  ],
  email: [
    'email_header', 'email_body', 'email_button', 'email_divider', 'email_social', 'email_footer',
    'email_image', 'email_text', 'heading', 'paragraph', 'image', 'button', 'divider', 'spacer'
  ],
  funnel: [
    'hero', 'features', 'testimonials', 'pricing', 'cta', 'grid', 'columns', 'divider', 'spacer',
    'heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'button',
    'lead_form', 'countdown', 'social_proof', 'trust_badges', 'exit_intent'
  ]
};

// Core Block Interface
export interface UnifiedBlock {
  id: string;
  type: UnifiedBlockType;
  content: BlockContent;
  styles?: BlockStyles;
  meta?: BlockMeta;
  children?: UnifiedBlock[]; // For nested blocks (columns, containers)
}

// Multi-Item Block (complex blocks with multiple items)
export interface MultiItemBlock extends UnifiedBlock {
  type: 'hero' | 'features' | 'testimonials' | 'pricing' | 'grid' | 'gallery' | 'timeline' | 'step_flow' | 'bento_grid' | 'comparison' | 'table_of_contents' | 'social_proof' | 'gallery';
  items: BlockItem[];
  layout: BlockLayout;
}

export interface BlockItem {
  id: string;
  fields: Record<string, any>;
  order: number;
}

export interface BlockLayout {
  columns: 1 | 2 | 3 | 4 | 'auto';
  spacing: 'tight' | 'normal' | 'loose' | 'none';
  alignment: 'left' | 'center' | 'right' | 'stretch';
  distribution: 'equal' | 'auto';
}

// Block Content - Combined interface for flexibility
export interface BlockContent extends TextContent, MediaContent, LayoutContent, InteractiveContent, MarketingContent, EmailContent {
  [key: string]: any; // Allow additional properties
}

export interface TextContent {
  text?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  caption?: string;
  label?: string;
}

export interface MediaContent {
  url?: string;
  alt?: string;
  caption?: string;
  thumbnail?: string;
  mimeType?: string;
  size?: number;
  duration?: number;
  provider?: 'youtube' | 'vimeo' | 'custom';
  embedCode?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
}

export interface LayoutContent {
  backgroundColor?: string;
  backgroundImage?: string;
  overlay?: {
    enabled: boolean;
    color: string;
    opacity: number;
  };
  minHeight?: string;
  maxWidth?: string;
  padding?: SpacingConfig;
  margin?: SpacingConfig;
}

export interface InteractiveContent {
  question?: string;
  options?: string[];
  correctAnswer?: number;
  explanation?: string;
  allowMultiple?: boolean;
  scenarioSteps?: ScenarioStep[];
  timelineItems?: TimelineItem[];
  hotspots?: Hotspot[];
  tabs?: Tab[];
  accordionItems?: AccordionItem[];
}

export interface MarketingContent {
  buttonText?: string;
  buttonUrl?: string;
  buttonStyle?: 'primary' | 'secondary' | 'outline' | 'ghost';
  target?: '_self' | '_blank';
  formFields?: FormField[];
  countdownTarget?: string;
  countdownStyle?: 'compact' | 'full';
  testimonials?: Testimonial[];
  trustBadges?: TrustBadge[];
}

export interface EmailContent {
  subject?: string;
  preheader?: string;
  fromName?: string;
  fromEmail?: string;
  replyTo?: string;
}

// Supporting Types
export interface ScenarioStep {
  id: string;
  title: string;
  description: string;
  options: ScenarioOption[];
}

export interface ScenarioOption {
  id: string;
  text: string;
  nextStepId?: string;
  isCorrect?: boolean;
  feedback?: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
}

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
}

export interface Tab {
  id: string;
  label: string;
  content: UnifiedBlock[];
}

export interface AccordionItem {
  id: string;
  title: string;
  content: UnifiedBlock[];
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio';
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  rating?: number;
}

export interface TrustBadge {
  id: string;
  icon: string;
  text: string;
}

// Block Styles
export interface BlockStyles {
  // Typography
  fontFamily?: string;
  fontSize?: string | number;
  fontWeight?: 'normal' | 'bold' | 'lighter' | number;
  lineHeight?: number | string;
  letterSpacing?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
  textDecoration?: 'none' | 'underline' | 'line-through';
  textColor?: string;
  
  // Colors & Backgrounds
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string;
  backgroundRepeat?: 'repeat' | 'no-repeat' | 'repeat-x' | 'repeat-y';
  gradient?: string;
  
  // Spacing
  padding?: SpacingConfig;
  margin?: SpacingConfig;
  gap?: number | string;
  
  // Layout
  width?: 'full' | 'contained' | 'narrow' | 'auto' | string;
  height?: string | number;
  maxWidth?: string;
  maxHeight?: string;
  minHeight?: string;
  display?: 'block' | 'flex' | 'grid';
  flexDirection?: 'row' | 'column';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  
  // Effects
  borderWidth?: number | string;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted' | 'none';
  borderRadius?: number | string;
  boxShadow?: string;
  shadowColor?: string;
  shadowOpacity?: number;
  opacity?: number;
  
  // Transforms
  transform?: string;
  rotate?: number;
  scale?: number;
  
  // Advanced
  zIndex?: number;
  overflow?: 'visible' | 'hidden' | 'scroll' | 'auto';
  position?: 'static' | 'relative' | 'absolute' | 'fixed';
  left?: string | number;
  top?: string | number;
  right?: string | number;
  bottom?: string | number;
  
  // Animations
  animation?: string;
  transition?: string;
  hover?: Partial<BlockStyles>;
}

export interface SpacingConfig {
  top?: number | string;
  right?: number | string;
  bottom?: number | string;
  left?: number | string;
  x?: number | string;
  y?: number | string;
  all?: number | string;
}

// Block Metadata
export interface BlockMeta {
  locked?: boolean;
  visible?: boolean;
  collapsed?: boolean;
  createdAt?: string;
  updatedAt?: string;
  author?: string;
  version?: number;
  layoutMode?: 'structured' | 'freeform';
}

// Template System
export interface ContentTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail?: string;
  mode: BuilderMode;
  isPremium: boolean;
  isFeatured?: boolean;
  blocks: UnifiedBlock[];
  globalStyles?: Partial<BlockStyles>;
  isSystem?: boolean;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// Content Item (stored content)
export interface ContentItem {
  id: string;
  type: ContentType;
  mode: BuilderMode;
  title: string;
  slug?: string;
  description?: string;
  blocks: UnifiedBlock[];
  globalStyles?: Partial<BlockStyles>;
  meta?: ContentMeta;
  status: 'draft' | 'published' | 'archived' | 'scheduled';
  publishedAt?: string;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
  version?: number;
}

export interface ContentMeta {
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
    ogImage?: string;
    noIndex?: boolean;
  };
  analytics?: {
    trackingId?: string;
    customEvents?: Record<string, string>;
  };
  access?: {
    public?: boolean;
    password?: string;
    allowedRoles?: string[];
    expirationDate?: string;
  };
}

// Builder Context
export interface BuilderContext {
  mode: BuilderMode;
  contentType: ContentType;
  allowedBlocks: UnifiedBlockType[];
  templates: ContentTemplate[];
  constraints: BuilderConstraints;
  settings: BuilderSettings;
}

export interface BuilderConstraints {
  maxBlocks?: number;
  allowedBlockTypes?: UnifiedBlockType[];
  requiredBlocks?: UnifiedBlockType[];
  enableNestedBlocks?: boolean;
  enableAnimations?: boolean;
  enableCustomCode?: boolean;
  enableMediaUpload?: boolean;
  maxFileSize?: number;
  allowedFileTypes?: string[];
}

export interface BuilderSettings {
  autosaveInterval?: number;
  showGrid?: boolean;
  snapToGrid?: boolean;
  gridSize?: number;
  previewDevice?: 'desktop' | 'tablet' | 'mobile';
  darkMode?: boolean;
  sidebarCollapsed?: boolean;
}

// Block Registry Entry
export interface BlockRegistryEntry {
  type: UnifiedBlockType;
  category: 'layout' | 'content' | 'interactive' | 'marketing' | 'email';
  label: string;
  description: string;
  icon: string;
  defaultContent: BlockContent;
  defaultStyles: Partial<BlockStyles>;
  allowedModes: BuilderMode[];
  isMultiItem: boolean;
  maxItems?: number;
  hasChildren: boolean;
  editableInline: boolean;
  properties: BlockProperty[];
}

export interface BlockProperty {
  name: string;
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'color' | 'image' | 'url' | 'array';
  label: string;
  default?: any;
  options?: string[];
  required?: boolean;
}

// Export helper functions
export function isMultiItemBlock(block: UnifiedBlock): block is MultiItemBlock {
  return ['hero', 'features', 'testimonials', 'pricing', 'grid', 'gallery', 'timeline', 'step_flow', 'bento_grid', 'comparison', 'table_of_contents', 'social_proof', 'checklist'].includes(block.type);
}

export function getAllowedBlocks(mode: BuilderMode): UnifiedBlockType[] {
  return BLOCKS_BY_MODE[mode] || [];
}

export function isBlockAllowed(type: UnifiedBlockType, mode: BuilderMode): boolean {
  return BLOCKS_BY_MODE[mode]?.includes(type) || false;
}

// Re-export from blockRegistry
export * from './blockRegistry';
