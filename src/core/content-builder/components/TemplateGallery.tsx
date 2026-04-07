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
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ALL_TEMPLATES } from '../types/templates';
import type { ContentTemplate, BuilderMode } from '../types/blocks';

interface TemplateGalleryProps {
  className?: string;
}

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ className = '' }) => {
  const { mode } = useBuilderContext();
  const { applyTemplate, toggleTemplates, templates: customTemplates } = useBuilder();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

  // Get templates for current mode
  const modeTemplates = ALL_TEMPLATES.filter(t => t.category === mode) || [];
  // Sort templates: Featured first, then Premium, then by Name
  const allTemplates = [...modeTemplates, ...customTemplates.filter(t => t.mode === mode)].sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    if (a.isPremium && !b.isPremium) return -1;
    if (!a.isPremium && b.isPremium) return 1;
    return a.name.localeCompare(b.name);
  });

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
      className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
    >
      {/* Preview Area */}
      <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 relative overflow-hidden">
        {/* Thumbnail Image */}
        {template.thumbnail ? (
          <img 
            src={template.thumbnail} 
            alt={template.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <LayoutTemplate className="w-16 h-16 text-gray-300 dark:text-gray-600" />
          </div>
        )}

        <div className="absolute inset-0 bg-black/5" />

        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {template.isFeatured && (
            <div className="px-2.5 py-1 bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider rounded shadow-lg flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-current" />
              Featured
            </div>
          )}
          {template.isPremium && (
            <div className="px-2.5 py-1 bg-primary-600 text-white text-[10px] font-black uppercase tracking-wider rounded shadow-lg">
              Premium
            </div>
          )}
        </div>

        {/* Block Count */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded text-[9px] font-black text-gray-800 dark:text-gray-200">
          {template.blocks.length} BLOCKS
        </div>

        {/* Interactive Overlay */}
        <div className={`absolute inset-0 bg-primary-600/60 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-2 px-6 py-2.5 bg-white text-primary-600 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Check className="w-4 h-4" />
            Use Template
          </div>
        </div>
      </div>

      {/* Info Area */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1.5">
          <div className="flex-1 min-w-0">
            <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.15em] leading-none mb-1 block">
              {template.category}
            </span>
            <h3 className="font-bold text-gray-900 dark:text-white leading-snug truncate">
              {template.name}
            </h3>
          </div>
        </div>
        
        {template.description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-1 leading-relaxed">
            {template.description}
          </p>
        )}

        {/* Footer / Tags */}
        <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {template.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="text-[9px] text-gray-400 font-bold uppercase">
                #{tag}
              </span>
            ))}
          </div>
          <div className="w-6 h-6 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateGallery;
