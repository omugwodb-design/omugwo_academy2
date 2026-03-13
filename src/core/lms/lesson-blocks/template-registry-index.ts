/**
 * Template Registry Index
 * 
 * Combines all templates and exports the complete registry.
 */

import { ENRICHED_TEMPLATES } from './enriched-templates';
import { COMPREHENSIVE_TEMPLATES } from './comprehensive-templates';
import { TemplateCategory, TEMPLATE_CATEGORIES } from './template-types';
import { LessonTemplate, INTERACTIVE_COURSE_TEMPLATES } from './templates/course-registry';

// Use a flexible type that accommodates both template formats
type CombinedTemplate = LessonTemplate & Record<string, unknown>;

// Create a record of comprehensive templates by ID
const COMPREHENSIVE_TEMPLATES_MAP: Record<string, CombinedTemplate> = COMPREHENSIVE_TEMPLATES.reduce((acc, template) => {
  acc[template.metadata.id] = template as unknown as CombinedTemplate;
  return acc;
}, {} as Record<string, CombinedTemplate>);

// Convert enriched templates to combined format
const ENRICHED_TEMPLATES_MAP: Record<string, CombinedTemplate> = {};
for (const [key, value] of Object.entries(ENRICHED_TEMPLATES)) {
  ENRICHED_TEMPLATES_MAP[key] = value as unknown as CombinedTemplate;
}

// Combine all templates including interactive courses
export const ALL_TEMPLATES: Record<string, CombinedTemplate> = {
  ...ENRICHED_TEMPLATES_MAP,
  ...COMPREHENSIVE_TEMPLATES_MAP,
  ...(INTERACTIVE_COURSE_TEMPLATES as Record<string, CombinedTemplate>),
};

export const COMPLETE_TEMPLATE_LIST: LessonTemplate[] = Object.values(ALL_TEMPLATES);

// Helper functions
export function getTemplatesByCategory(category: TemplateCategory): LessonTemplate[] {
  return COMPLETE_TEMPLATE_LIST.filter(t => t.metadata.category === category);
}

export function getFeaturedTemplates(): LessonTemplate[] {
  return COMPLETE_TEMPLATE_LIST.filter(t => t.metadata.featured);
}

export function getTemplateById(id: string): LessonTemplate | undefined {
  return ALL_TEMPLATES[id];
}

// Re-export types
export * from './template-types';

// Export individual registries
export { ENRICHED_TEMPLATES } from './enriched-templates';

export default ALL_TEMPLATES;
