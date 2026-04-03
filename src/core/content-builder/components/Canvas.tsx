import React from 'react';
import { useBuilder } from '../store/builderStore';
import { BlockRenderer } from './BlockRenderer';
import { BLOCKS_BY_MODE } from '../types/blocks';
import type { UnifiedBlockType } from '../types/blocks';

interface CanvasProps {
  className?: string;
}

// Block Menu Component
const BlockMenu: React.FC<{ onSelect: (type: UnifiedBlockType) => void; mode: string }> = ({ onSelect, mode }) => {
  const availableBlocks = BLOCKS_BY_MODE[mode as keyof typeof BLOCKS_BY_MODE] || [];
  
  const categories = {
    'Layout': ['hero', 'features', 'testimonials', 'pricing', 'cta', 'grid', 'columns', 'divider', 'spacer', 'container'],
    'Content': ['heading', 'paragraph', 'image', 'video', 'gallery', 'quote', 'list', 'table', 'code', 'embed', 'file', 'audio'],
    'Interactive': ['hotspot', 'flip_card', 'tabs', 'accordion', 'quiz', 'poll', 'scenario', 'timeline', 'step_flow', 'progress_tracker', 'interactive_quiz'],
    'Marketing': ['lead_form', 'countdown', 'social_proof', 'trust_badges', 'exit_intent', 'announcement_bar', 'popup', 'author_box', 'related_posts', 'newsletter_signup'],
    'Basic': ['heading', 'paragraph', 'image', 'video', 'button', 'quote', 'list', 'divider', 'spacer'],
  };
  
  const getCategoryLabel = (type: string) => {
    const labels: Record<string, string> = {
      hero: 'Hero Section',
      features: 'Features Grid',
      testimonials: 'Testimonials',
      pricing: 'Pricing Table',
      cta: 'Call to Action',
      grid: 'Grid Layout',
      columns: 'Columns',
      divider: 'Divider',
      spacer: 'Spacer',
      container: 'Container',
      heading: 'Heading',
      paragraph: 'Paragraph',
      image: 'Image',
      video: 'Video',
      gallery: 'Gallery',
      quote: 'Quote',
      list: 'List',
      table: 'Table',
      code: 'Code Block',
      embed: 'Embed',
      file: 'File',
      audio: 'Audio',
      button: 'Button',
      hotspot: 'Hotspot',
      flip_card: 'Flip Card',
      tabs: 'Tabs',
      accordion: 'Accordion',
      quiz: 'Quiz',
      poll: 'Poll',
      scenario: 'Scenario',
      timeline: 'Timeline',
      step_flow: 'Step Flow',
      progress_tracker: 'Progress Tracker',
      interactive_quiz: 'Interactive Quiz',
      lead_form: 'Lead Form',
      countdown: 'Countdown',
      social_proof: 'Social Proof',
      trust_badges: 'Trust Badges',
      exit_intent: 'Exit Intent',
      announcement_bar: 'Announcement Bar',
      popup: 'Popup',
      author_box: 'Author Box',
      related_posts: 'Related Posts',
      newsletter_signup: 'Newsletter Signup',
    };
    return labels[type] || type;
  };

  return (
    <div className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-full overflow-y-auto">
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Add Blocks</h3>
        
        {Object.entries(categories).map(([category, types]) => {
          const availableTypes = types.filter(t => availableBlocks.includes(t as UnifiedBlockType));
          if (availableTypes.length === 0) return null;
          
          return (
            <div key={category} className="mb-6">
              <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">{category}</h4>
              <div className="space-y-1">
                {availableTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => onSelect(type as UnifiedBlockType)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    {getCategoryLabel(type)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Property Panel Component
const PropertyPanel: React.FC = () => {
  const { selectedBlock, updateBlockContent, updateBlockStyles } = useBuilder();
  
  if (!selectedBlock) {
    return (
      <div className="w-72 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 h-full p-4">
        <p className="text-gray-500 text-sm">Select a block to edit its properties</p>
      </div>
    );
  }

  return (
    <div className="w-72 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 h-full overflow-y-auto">
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Properties</h3>
        
        {/* Content Properties */}
        <div className="space-y-4">
          {Object.entries(selectedBlock.content).map(([key, value]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 capitalize">
                {key}
              </label>
              {typeof value === 'string' && value.length > 50 ? (
                <textarea
                  value={value}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateBlockContent(selectedBlock.id, { [key]: e.currentTarget.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800"
                  rows={3}
                />
              ) : typeof value === 'string' ? (
                <input
                  type="text"
                  value={value}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateBlockContent(selectedBlock.id, { [key]: e.currentTarget.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800"
                />
              ) : null}
            </div>
          ))}
        </div>
        
        {/* Style Properties */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Styling</h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Alignment</label>
              <select
                value={selectedBlock.styles?.textAlign || 'left'}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => updateBlockStyles(selectedBlock.id, { textAlign: e.currentTarget.value as any })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800"
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Background Color</label>
              <input
                type="color"
                value={selectedBlock.styles?.backgroundColor || '#ffffff'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateBlockStyles(selectedBlock.id, { backgroundColor: e.currentTarget.value })}
                className="w-full h-10 rounded-lg cursor-pointer"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Text Color</label>
              <input
                type="color"
                value={selectedBlock.styles?.textColor || '#000000'}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateBlockStyles(selectedBlock.id, { textColor: e.currentTarget.value })}
                className="w-full h-10 rounded-lg cursor-pointer"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Padding</label>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(selectedBlock.styles?.padding?.all as string) || 0}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateBlockStyles(selectedBlock.id, { padding: { all: `${e.currentTarget.value}px` } })}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Canvas Component
export const Canvas: React.FC<CanvasProps> = ({ className = '' }) => {
  const {
    blocks,
    title,
    setTitle,
    selectedBlockId,
    selectBlock,
    addBlock,
    deleteBlock,
    duplicateBlock,
    mode,
    showBlockMenu,
    toggleBlockMenu,
    settings,
    updateSettings,
  } = useBuilder();

  const handleAddBlock = (type: UnifiedBlockType) => {
    addBlock(type, blocks.length);
    toggleBlockMenu();
  };

  const selectedBlock = selectedBlockId ? blocks.find(b => b.id === selectedBlockId) : null;

  return (
    <div className={`flex h-full ${className}`}>
      {/* Left Sidebar - Block Menu */}
      {showBlockMenu && (
        <BlockMenu onSelect={handleAddBlock} mode={mode} />
      )}

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50 dark:bg-gray-950">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleBlockMenu}
              className={`p-2 rounded-lg transition-colors ${showBlockMenu ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />
            <input
              type="text"
              value={title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
              placeholder="Page Title"
              className="font-semibold text-gray-900 dark:text-white bg-transparent border-none focus:outline-none focus:ring-0 min-w-[200px]"
            />
          </div>
          
          <div className="flex items-center gap-2">
            {/* Device Preview Toggle */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {(['desktop', 'tablet', 'mobile'] as const).map((device) => (
                <button
                  key={device}
                  onClick={() => updateSettings({ previewDevice: device })}
                  className={`p-2 rounded-md transition-colors ${
                    settings.previewDevice === device 
                      ? 'bg-white dark:bg-gray-700 shadow-sm' 
                      : 'hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {device === 'desktop' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                  {device === 'tablet' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
                  {device === 'mobile' && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
                </button>
              ))}
            </div>
            
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700" />
            
            {/* Grid Toggle */}
            <button
              onClick={() => updateSettings({ showGrid: !settings.showGrid })}
              className={`p-2 rounded-lg transition-colors ${settings.showGrid ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Canvas Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div 
            className={`
              mx-auto bg-white dark:bg-gray-900 min-h-[500px] shadow-sm rounded-lg
              ${settings.previewDevice === 'mobile' ? 'max-w-[375px]' : ''}
              ${settings.previewDevice === 'tablet' ? 'max-w-[768px]' : ''}
              ${settings.previewDevice === 'desktop' ? 'max-w-[1200px]' : ''}
            `}
            style={settings.showGrid ? {
              backgroundImage: `
                linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
              `,
              backgroundSize: `${settings.gridSize * 4}px ${settings.gridSize * 4}px`,
            } : {}}
          >
            {blocks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <p className="text-lg font-medium">Your canvas is empty</p>
                <p className="text-sm mt-1">Click the menu button to add blocks</p>
                <button
                  onClick={toggleBlockMenu}
                  className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add Your First Block
                </button>
              </div>
            ) : (
              <div className="space-y-4 p-8">
                {blocks.map((block, index) => (
                  <div key={block.id} className="relative group">
                    {/* Block actions */}
                    {selectedBlockId === block.id && (
                      <div className="absolute -right-12 top-0 flex flex-col gap-1">
                        <button
                          onClick={() => duplicateBlock(block.id)}
                          className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                          title="Duplicate"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                        <button
                          onClick={() => deleteBlock(block.id)}
                          className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600"
                          title="Delete"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                    
                    <BlockRenderer
                      block={block}
                      isSelected={selectedBlockId === block.id}
                      onClick={() => selectBlock(block.id)}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Properties */}
      <PropertyPanel />
    </div>
  );
};

export default Canvas;
