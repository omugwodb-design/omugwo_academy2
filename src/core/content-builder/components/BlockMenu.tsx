import React from 'react';
import { useBuilder } from '../store/builderStore';
import { useBuilderContext } from '../BuilderContext';
import { 
  Type, Image, Video, Quote, LayoutTemplate, 
  List, Code, Table, Plus, Sparkles, MousePointer,
  Columns, Grid3X3, Minus, Box, FileText,
  CheckSquare, Play, Clock, Users, Star,
  FormInput, Bell, Zap, Award, BookOpen,
  BarChart, Mail, Fingerprint, Timer,
  Container, Palette, ChevronDown,
  Map as MapIcon,
  Layout as LayoutIcon,
  ArrowRight
} from 'lucide-react';
import type { UnifiedBlockType } from '../types/blocks';

interface BlockMenuProps {
  className?: string;
}

interface BlockCategory {
  id: string;
  label: string;
  icon: React.ElementType;
  blocks: BlockItem[];
}

interface BlockItem {
  type: UnifiedBlockType;
  label: string;
  icon: React.ElementType;
  description?: string;
  isNew?: boolean;
}

const BLOCK_CATEGORIES: BlockCategory[] = [
  {
    id: 'basic',
    label: 'Basic',
    icon: Box,
    blocks: [
      { type: 'heading', label: 'Heading', icon: Type, description: 'Section titles and headers' },
      { type: 'paragraph', label: 'Paragraph', icon: FileText, description: 'Text content blocks' },
      { type: 'image', label: 'Image', icon: Image, description: 'Single images with captions' },
      { type: 'video', label: 'Video', icon: Video, description: 'Embedded videos' },
      { type: 'button', label: 'Button', icon: MousePointer, description: 'Clickable action buttons' },
      { type: 'divider', label: 'Divider', icon: Minus, description: 'Horizontal separators' },
      { type: 'spacer', label: 'Spacer', icon: Plus, description: 'Add vertical space' },
    ],
  },
  {
    id: 'layout',
    label: 'Layout',
    icon: LayoutTemplate,
    blocks: [
      { type: 'container', label: 'Container', icon: Box, description: 'Group content together' },
      { type: 'columns', label: 'Columns', icon: Columns, description: 'Multi-column layout' },
      { type: 'grid', label: 'Grid', icon: Grid3X3, description: 'Grid-based layout' },
      { type: 'bento_grid', label: 'Bento Grid', icon: Grid3X3, description: 'Modern grid layout', isNew: true },
      { type: 'map', label: 'Location Map', icon: MapIcon, description: 'Interactive map', isNew: true },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    icon: BookOpen,
    blocks: [
      { type: 'quote', label: 'Quote', icon: Quote, description: 'Blockquotes with attribution' },
      { type: 'list', label: 'List', icon: List, description: 'Bulleted or numbered lists' },
      { type: 'table', label: 'Table', icon: Table, description: 'Data tables' },
      { type: 'code', label: 'Code', icon: Code, description: 'Syntax highlighted code' },
      { type: 'gallery', label: 'Gallery', icon: Grid3X3, description: 'Image galleries' },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    icon: Zap,
    blocks: [
      { type: 'hero', label: 'Hero', icon: LayoutIcon, description: 'Large banner section', isNew: true },
      { type: 'features', label: 'Features', icon: Star, description: 'Feature highlights grid' },
      { type: 'testimonials', label: 'Testimonials', icon: Users, description: 'Customer testimonials' },
      { type: 'pricing', label: 'Pricing', icon: BarChart, description: 'Pricing tables' },
      { type: 'comparison', label: 'Comparison', icon: Columns, description: 'Feature comparison', isNew: true },
      { type: 'cta', label: 'Call to Action', icon: ArrowRight, description: 'Conversion-focused section' },
      { type: 'lead_form', label: 'Lead Form', icon: FormInput, description: 'Capture leads' },
      { type: 'social_proof', label: 'Social Proof', icon: Users, description: 'Trust indicators' },
    ],
  },
  {
    id: 'interactive',
    label: 'Interactive',
    icon: Sparkles,
    blocks: [
      { type: 'quiz', label: 'Quiz', icon: CheckSquare, description: 'Knowledge checks' },
      { type: 'poll', label: 'Poll', icon: BarChart, description: 'Opinion polls' },
      { type: 'tabs', label: 'Tabs', icon: LayoutIcon, description: 'Tabbed content' },
      { type: 'accordion', label: 'Accordion', icon: ChevronDown, description: 'Collapsible sections' },
      { type: 'timeline', label: 'Timeline', icon: Clock, description: 'Interactive visual timeline', isNew: true },
    ],
  },
  {
    id: 'blog-specific',
    label: 'Blog Elements',
    icon: FileText,
    blocks: [
      { type: 'author_box', label: 'Author Box', icon: Users, description: 'Author bio and avatar' },
      { type: 'related_posts', label: 'Related Posts', icon: LayoutIcon, description: 'Related content grid' },
      { type: 'newsletter_signup', label: 'Newsletter', icon: Mail, description: 'Signup form' },
    ],
  },
];

export const BlockMenu: React.FC<BlockMenuProps> = ({ className = '' }) => {
  const { addBlock, toggleBlockMenu } = useBuilder();
  const { isBlockAvailable } = useBuilderContext();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [expandedCategories, setExpandedCategories] = React.useState<string[]>(['basic', 'blog-specific']);

  const handleAddBlock = (type: UnifiedBlockType) => {
    addBlock(type);
    toggleBlockMenu();
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  // Filter blocks based on search
  const filteredCategories = BLOCK_CATEGORIES.map(category => ({
    ...category,
    blocks: category.blocks.filter(block => 
      block.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      block.description?.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category => category.blocks.length > 0);

  return (
    <div className={`w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Add Blocks</h2>
          <button
            onClick={toggleBlockMenu}
            className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500"
          >
            <Plus className="w-5 h-5 rotate-45" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.currentTarget.value)}
            placeholder="Search blocks..."
            className="w-full pl-9 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
          />
          <Plus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredCategories.map((category) => {
          const isExpanded = expandedCategories.includes(category.id);
          const Icon = category.icon;

          return (
            <div key={category.id}>
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Icon className="w-4 h-4 text-gray-500" />
                <span className="flex-1 text-sm font-medium text-gray-700 dark:text-gray-300 text-left">
                  {category.label}
                </span>
                <ChevronDown 
                  className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? '' : '-rotate-90'}`}
                />
              </button>

              {/* Blocks List */}
              {isExpanded && (
                <div className="mt-1 ml-2 space-y-0.5">
                  {category.blocks
                    .filter(block => isBlockAvailable(block.type))
                    .map((block) => {
                      const BlockIcon = block.icon;
                      return (
                        <button
                          key={block.type}
                          onClick={() => handleAddBlock(block.type)}
                          className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors group"
                        >
                          <div className="p-1.5 bg-gray-100 dark:bg-gray-800 rounded-md group-hover:bg-white dark:group-hover:bg-gray-700">
                            <BlockIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          </div>
                          <div className="flex-1 text-left">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {block.label}
                              </span>
                              {block.isNew && (
                                <span className="px-1.5 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-600 text-[10px] font-bold uppercase rounded">
                                  New
                                </span>
                              )}
                            </div>
                            {block.description && (
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                {block.description}
                              </p>
                            )}
                          </div>
                        </button>
                      );
                    })}
                </div>
              )}
            </div>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="p-4 text-center">
            <p className="text-sm text-gray-500">No blocks found</p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-sm text-primary-600 hover:underline mt-1"
            >
              Clear search
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={toggleBlockMenu}
          className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors"
        >
          Close Menu
        </button>
      </div>
    </div>
  );
};

export default BlockMenu;
