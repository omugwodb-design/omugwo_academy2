import React from 'react';
import { useBuilder } from '../store/builderStore';
import { useBuilderContext } from '../BuilderContext';
import { 
  LayoutTemplate, 
  X, 
  Plus,
  Search,
  Filter,
  Check,
  ArrowRight
} from 'lucide-react';
import type { ContentTemplate, BuilderMode } from '../types/blocks';

interface TemplateGalleryProps {
  className?: string;
}

// Sample templates for each mode
const SAMPLE_TEMPLATES: Record<BuilderMode, ContentTemplate[]> = {
  website: [
    {
      id: 'landing-page',
      name: 'Landing Page',
      description: 'High-converting landing page with hero, features, and CTA',
      category: 'Marketing',
      mode: 'website',
      blocks: [
        { id: '1', type: 'hero', content: { heading: 'Welcome', subheading: 'Start your journey', ctaText: 'Get Started', ctaUrl: '#' } },
        { id: '2', type: 'features', content: {}, items: [{ id: 'f1', fields: { title: 'Feature 1', description: 'Description' }, order: 0 }] },
        { id: '3', type: 'cta', content: { heading: 'Ready to start?', buttonText: 'Sign Up', buttonUrl: '#' } },
      ],
    },
    {
      id: 'about-page',
      name: 'About Page',
      description: 'Tell your story with team section and mission',
      category: 'Company',
      mode: 'website',
      blocks: [
        { id: '1', type: 'heading', content: { text: 'About Us', level: 1 }, styles: { textAlign: 'center' } },
        { id: '2', type: 'paragraph', content: { text: 'Our story begins...' } },
        { id: '3', type: 'testimonials', content: {}, items: [{ id: 't1', fields: { quote: 'Great company!', author: 'Jane Doe' }, order: 0 }] },
      ],
    },
  ],
  blog: [
    {
      id: 'article-standard',
      name: 'Standard Article',
      description: 'Classic blog post with featured image',
      category: 'Article',
      mode: 'blog',
      blocks: [
        { id: '1', type: 'heading', content: { text: 'Article Title', level: 1 }, styles: { textAlign: 'center' } },
        { id: '2', type: 'image', content: { url: '', alt: 'Featured image' }, styles: { width: 'full' } },
        { id: '3', type: 'paragraph', content: { text: 'Start your article...' } },
      ],
    },
    {
      id: 'tutorial-guide',
      name: 'Tutorial Guide',
      description: 'Step-by-step tutorial with numbered sections',
      category: 'Tutorial',
      mode: 'blog',
      blocks: [
        { id: '1', type: 'heading', content: { text: 'How To Guide', level: 1 } },
        { id: '2', type: 'paragraph', content: { text: 'Learn how to...' } },
        { id: '3', type: 'list', content: { items: ['Step 1', 'Step 2', 'Step 3'], style: 'ordered' } },
      ],
    },
  ],
  course: [
    {
      id: 'lesson-standard',
      name: 'Standard Lesson',
      description: 'Interactive lesson with video and quiz',
      category: 'Lesson',
      mode: 'course',
      blocks: [
        { id: '1', type: 'heading', content: { text: 'Lesson Title', level: 1 } },
        { id: '2', type: 'video', content: { url: '', provider: 'youtube' } },
        { id: '3', type: 'paragraph', content: { text: 'In this lesson...' } },
        { id: '4', type: 'quiz', content: { question: 'Test your knowledge', options: ['A', 'B', 'C'], correctAnswer: 0 } },
      ],
    },
  ],
  landing: [
    {
      id: 'sales-page',
      name: 'Sales Page',
      description: 'High-converting sales page with social proof',
      category: 'Sales',
      mode: 'landing',
      blocks: [
        { id: '1', type: 'hero', content: { heading: 'Transform Your Life', subheading: 'Join thousands of success stories', ctaText: 'Get Instant Access', ctaUrl: '#' } },
        { id: '2', type: 'social_proof', content: {} },
        { id: '3', type: 'pricing', content: {}, items: [{ id: 'p1', fields: { name: 'Basic', price: '$97', features: ['Feature 1', 'Feature 2'] }, order: 0 }] },
        { id: '4', type: 'countdown', content: { target: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() } },
      ],
    },
  ],
  email: [
    {
      id: 'newsletter-standard',
      name: 'Newsletter',
      description: 'Standard newsletter layout with header and footer',
      category: 'Email',
      mode: 'email',
      blocks: [
        { id: '1', type: 'email_header', content: { text: 'Company Logo' } },
        { id: '2', type: 'heading', content: { text: 'Newsletter Title', level: 1 } },
        { id: '3', type: 'paragraph', content: { text: 'Your newsletter content...' } },
        { id: '4', type: 'email_footer', content: {} },
      ],
    },
  ],
  funnel: [
    {
      id: 'lead-magnet',
      name: 'Lead Magnet Funnel',
      description: 'Capture leads with valuable content offer',
      category: 'Funnel',
      mode: 'funnel',
      blocks: [
        { id: '1', type: 'hero', content: { heading: 'Free Download', subheading: 'Get our exclusive guide', ctaText: 'Download Now', ctaUrl: '#' } },
        { id: '2', type: 'lead_form', content: { heading: 'Enter Your Email', fields: [{ type: 'email', label: 'Email', required: true }] } },
        { id: '3', type: 'social_proof', content: {} },
      ],
    },
  ],
};

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ className = '' }) => {
  const { mode } = useBuilderContext();
  const { applyTemplate, toggleTemplates, templates: customTemplates } = useBuilder();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

  // Get templates for current mode
  const modeTemplates = SAMPLE_TEMPLATES[mode] || [];
  const allTemplates = [...modeTemplates, ...customTemplates.filter(t => t.mode === mode)];

  // Get unique categories
  const categories = ['all', ...new Set(allTemplates.map(t => t.category))];

  // Filter templates
  const filteredTemplates = allTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleApplyTemplate = (template: ContentTemplate) => {
    applyTemplate(template);
    toggleTemplates();
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 ${className}`}>
      <div className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Choose a Template
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Start with a pre-designed layout for {mode} content
            </p>
          </div>
          <button
            onClick={toggleTemplates}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Search & Filter */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.currentTarget.value)}
              placeholder="Search templates..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredTemplates.length === 0 ? (
            <div className="text-center py-12">
              <LayoutTemplate className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">
                No templates found
              </h3>
              <p className="text-sm text-gray-500">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleApplyTemplate(template)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              {filteredTemplates.length} template{filteredTemplates.length !== 1 ? 's' : ''} available
            </p>
            <button
              onClick={() => {
                // Start from scratch
                toggleTemplates();
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Start from Scratch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Template Card Component
interface TemplateCardProps {
  template: ContentTemplate;
  onSelect: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
    >
      {/* Preview Area */}
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 relative overflow-hidden">
        {/* Placeholder Pattern */}
        <div className="absolute inset-0 flex items-center justify-center">
          <LayoutTemplate className="w-16 h-16 text-gray-300 dark:text-gray-600" />
        </div>

        {/* Block Count Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300">
          {template.blocks.length} blocks
        </div>

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-primary-600/90 flex items-center justify-center transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button className="flex items-center gap-2 px-4 py-2 bg-white text-primary-600 rounded-lg font-medium">
            <Check className="w-4 h-4" />
            Use Template
          </button>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wide">
              {template.category}
            </span>
            <h3 className="font-semibold text-gray-900 dark:text-white mt-1">
              {template.name}
            </h3>
          </div>
          {template.isSystem && (
            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[10px] font-bold uppercase rounded">
              System
            </span>
          )}
        </div>
        
        {template.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            {template.description}
          </p>
        )}

        {/* Footer */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            {template.blocks.length} blocks
          </span>
          <ArrowRight className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isHovered ? 'translate-x-1' : ''}`} />
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;
