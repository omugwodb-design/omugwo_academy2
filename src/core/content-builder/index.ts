// Content Builder Module - Unified exports
export * from './types/blocks';
export { type ContentTemplate as PageTemplate } from './types/blocks';
export type TemplateCategory = string;
export {
  BLOG_TEMPLATES,
  LANDING_TEMPLATES,
  SALES_TEMPLATES,
  COURSE_TEMPLATES,
  EMAIL_TEMPLATES,
  WEBSITE_TEMPLATES,
  ALL_TEMPLATES,
  getTemplatesByCategory,
  getTemplatesByTags,
  getTemplateById,
  searchTemplates,
} from './types/templates';
export * from './types/funnelBuilder';
export * from './BuilderContext';
export * from './store/builderStore';

// Utils
export * from './utils/emailRenderer';

// Components
export { Canvas } from './components/Canvas';
export { BlockRenderer } from './components/BlockRenderer';
export { Toolbar } from './components/Toolbar';
export { BlockMenu } from './components/BlockMenu';
export { PropertyPanel } from './components/PropertyPanel';
export { TemplateGallery } from './components/TemplateGallery';
export { ContentBuilder } from './components/ContentBuilder';
export { VisualBlockWrapper } from './components/VisualBlockWrapper';
