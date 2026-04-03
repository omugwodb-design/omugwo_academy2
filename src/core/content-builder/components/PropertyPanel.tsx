import React from 'react';
import { useBuilder } from '../store/builderStore';
import { 
  Type, Palette, Layout, MousePointer, Box,
  ChevronDown, ChevronRight, Image, Link, Settings
} from 'lucide-react';

interface PropertyPanelProps {
  className?: string;
}

type TabType = 'content' | 'style' | 'layout' | 'advanced';

export const PropertyPanel: React.FC<PropertyPanelProps> = ({ className = '' }) => {
  const {
    selectedBlock,
    selectedBlockId,
    updateBlockContent,
    updateBlockStyles,
  } = useBuilder();

  const [activeTab, setActiveTab] = React.useState<TabType>('content');

  if (!selectedBlock) {
    return (
      <div className={`w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 h-full ${className}`}>
        <div className="p-6 text-center">
          <MousePointer className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            No Block Selected
          </h3>
          <p className="text-xs text-gray-500">
            Click on a block in the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: 'content', label: 'Content', icon: Type },
    { id: 'style', label: 'Style', icon: Palette },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'advanced', label: 'Advanced', icon: Settings },
  ];

  return (
    <div className={`w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2 mb-1">
          <Box className="w-5 h-5 text-primary-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white capitalize">
            {selectedBlock.type.replace(/_/g, ' ')}
          </h2>
        </div>
        <p className="text-xs text-gray-500">ID: {selectedBlockId?.slice(0, 8)}...</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'content' && (
          <ContentTab 
            block={selectedBlock} 
            onUpdate={(content) => updateBlockContent(selectedBlock.id, content)}
          />
        )}
        {activeTab === 'style' && (
          <StyleTab 
            block={selectedBlock} 
            onUpdate={(styles) => updateBlockStyles(selectedBlock.id, styles)}
          />
        )}
        {activeTab === 'layout' && (
          <LayoutTab 
            block={selectedBlock} 
            onUpdate={(styles) => updateBlockStyles(selectedBlock.id, styles)}
          />
        )}
        {activeTab === 'advanced' && (
          <AdvancedTab block={selectedBlock} />
        )}
      </div>
    </div>
  );
};

// Content Tab
const ContentTab: React.FC<{ block: any; onUpdate: (content: any) => void }> = ({ block, onUpdate }) => {
  const contentFields: Record<string, { label: string; type: 'text' | 'textarea' | 'url' | 'number' | 'select' }> = {
    text: { label: 'Text', type: 'textarea' },
    heading: { label: 'Heading', type: 'text' },
    subheading: { label: 'Subheading', type: 'text' },
    body: { label: 'Body Text', type: 'textarea' },
    caption: { label: 'Caption', type: 'text' },
    url: { label: 'URL', type: 'url' },
    alt: { label: 'Alt Text', type: 'text' },
    buttonText: { label: 'Button Text', type: 'text' },
    buttonUrl: { label: 'Button URL', type: 'url' },
    author: { label: 'Author', type: 'text' },
  };

  return (
    <div className="space-y-4">
      {Object.entries(block.content).map(([key, value]) => {
        const field = contentFields[key];
        if (!field) return null;

        return (
          <div key={key}>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={value as string}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onUpdate({ [key]: e.currentTarget.value })}
                rows={3}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            ) : (
              <input
                type={field.type === 'number' ? 'number' : 'text'}
                value={value as string}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ [key]: e.currentTarget.value })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            )}
          </div>
        );
      })}

      {/* Quick Actions */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Quick Actions
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {block.type === 'image' && (
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Image className="w-4 h-4" />
              Replace
            </button>
          )}
          <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <Link className="w-4 h-4" />
            Add Link
          </button>
        </div>
      </div>
    </div>
  );
};

// Style Tab
const StyleTab: React.FC<{ block: any; onUpdate: (styles: any) => void }> = ({ block, onUpdate }) => {
  const styles = block.styles || {};

  return (
    <div className="space-y-4">
      {/* Typography Section */}
      <div>
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Typography
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Text Alignment</label>
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {['left', 'center', 'right'].map((align) => (
                <button
                  key={align}
                  onClick={() => onUpdate({ textAlign: align })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    styles.textAlign === align
                      ? 'bg-white dark:bg-gray-700 text-primary-600 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
                  }`}
                >
                  {align.charAt(0).toUpperCase() + align.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={styles.textColor || '#000000'}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ textColor: e.currentTarget.value })}
                  className="w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
                />
                <input
                  type="text"
                  value={styles.textColor || '#000000'}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ textColor: e.currentTarget.value })}
                  className="flex-1 px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Font Size</label>
              <select
                value={styles.fontSize || '16px'}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ fontSize: e.currentTarget.value })}
                className="w-full px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
              >
                <option value="12px">Small (12px)</option>
                <option value="14px">Normal (14px)</option>
                <option value="16px">Medium (16px)</option>
                <option value="20px">Large (20px)</option>
                <option value="24px">Extra Large (24px)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Colors Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Background
        </h4>
        
        <div>
          <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Background Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={styles.backgroundColor || '#ffffff'}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ backgroundColor: e.currentTarget.value })}
              className="w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
            />
            <input
              type="text"
              value={styles.backgroundColor || '#ffffff'}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ backgroundColor: e.currentTarget.value })}
              className="flex-1 px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
            />
            <button
              onClick={() => onUpdate({ backgroundColor: undefined })}
              className="px-2 py-1.5 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Spacing Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Spacing
        </h4>
        
        <div className="grid grid-cols-2 gap-3">
          {['padding', 'margin'].map((type) => (
            <div key={type}>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5 capitalize">
                {type}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={parseInt(styles[type]?.all as string) || 0}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  onUpdate({ [type]: { all: `${e.currentTarget.value}px` } })
                }
                className="w-full"
              />
              <div className="text-center text-xs text-gray-500 mt-1">
                {styles[type]?.all || '0px'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Border & Effects */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Border & Effects
        </h4>
        
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Border Width</label>
              <select
                value={styles.borderWidth || '0'}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ borderWidth: e.currentTarget.value })}
                className="w-full px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
              >
                <option value="0">None</option>
                <option value="1px">Thin (1px)</option>
                <option value="2px">Medium (2px)</option>
                <option value="4px">Thick (4px)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Border Radius</label>
              <select
                value={styles.borderRadius || '0'}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ borderRadius: e.currentTarget.value })}
                className="w-full px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
              >
                <option value="0">None</option>
                <option value="4px">Small</option>
                <option value="8px">Medium</option>
                <option value="16px">Large</option>
                <option value="9999px">Full</option>
              </select>
            </div>
          </div>

          {styles.borderWidth && styles.borderWidth !== '0' && (
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Border Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={styles.borderColor || '#000000'}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ borderColor: e.currentTarget.value })}
                  className="w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
                />
                <input
                  type="text"
                  value={styles.borderColor || '#000000'}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ borderColor: e.currentTarget.value })}
                  className="flex-1 px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Shadow Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Shadow
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Preset</label>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { value: 'none', label: 'None' },
                { value: 'sm', label: 'SM' },
                { value: 'md', label: 'MD' },
                { value: 'lg', label: 'LG' },
                { value: 'xl', label: 'XL' },
                { value: '2xl', label: '2XL' },
                { value: 'inner', label: 'Inner' },
              ].map((shadow) => (
                <button
                  key={shadow.value}
                  onClick={() => onUpdate({ boxShadow: shadow.value })}
                  className={`px-2 py-1.5 text-xs rounded transition-colors ${
                    styles.boxShadow === shadow.value || (shadow.value === 'none' && !styles.boxShadow)
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {shadow.label}
                </button>
              ))}
            </div>
          </div>

          {styles.boxShadow && styles.boxShadow !== 'none' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Shadow Color</label>
                <input
                  type="color"
                  value={styles.shadowColor || '#000000'}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ shadowColor: e.currentTarget.value })}
                  className="w-full h-8 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Opacity</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={styles.shadowOpacity || 25}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ shadowOpacity: parseInt(e.currentTarget.value) })}
                  className="w-full"
                />
                <div className="text-center text-xs text-gray-500">{styles.shadowOpacity || 25}%</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Transform Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Transform
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Rotate</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="-180"
                max="180"
                value={styles.rotate || 0}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ rotate: parseInt(e.currentTarget.value) })}
                className="flex-1"
              />
              <span className="text-xs text-gray-500 w-12 text-right">{styles.rotate || 0}°</span>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Scale</label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="50"
                max="150"
                value={(styles.scale || 1) * 100}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ scale: parseInt(e.currentTarget.value) / 100 })}
                className="flex-1"
              />
              <span className="text-xs text-gray-500 w-12 text-right">{Math.round((styles.scale || 1) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Opacity Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Opacity
        </h4>
        
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="0"
            max="100"
            value={(styles.opacity ?? 1) * 100}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ opacity: parseInt(e.currentTarget.value) / 100 })}
            className="flex-1"
          />
          <span className="text-xs text-gray-500 w-12 text-right">{Math.round((styles.opacity ?? 1) * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

// Layout Tab
const LayoutTab: React.FC<{ block: any; onUpdate: (styles: any) => void }> = ({ block, onUpdate }) => {
  const styles = block.styles || {};

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Width & Height
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Width</label>
            <select
              value={styles.width || 'full'}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ width: e.currentTarget.value })}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
            >
              <option value="full">Full Width</option>
              <option value="contained">Contained</option>
              <option value="narrow">Narrow</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Min Height</label>
            <input
              type="text"
              value={styles.minHeight || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ minHeight: e.currentTarget.value })}
              placeholder="e.g. 300px"
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Display
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Display Type</label>
            <select
              value={styles.display || 'block'}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ display: e.currentTarget.value })}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
            >
              <option value="block">Block</option>
              <option value="flex">Flex</option>
              <option value="grid">Grid</option>
            </select>
          </div>

          {styles.display === 'flex' && (
            <>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Direction</label>
                <select
                  value={styles.flexDirection || 'row'}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ flexDirection: e.currentTarget.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                >
                  <option value="row">Row</option>
                  <option value="column">Column</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Justify Content</label>
                <select
                  value={styles.justifyContent || 'flex-start'}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ justifyContent: e.currentTarget.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                >
                  <option value="flex-start">Start</option>
                  <option value="center">Center</option>
                  <option value="flex-end">End</option>
                  <option value="space-between">Space Between</option>
                  <option value="space-around">Space Around</option>
                </select>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Advanced Tab
const AdvancedTab: React.FC<{ block: any }> = ({ block }) => {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Block Information
        </h4>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
            <span className="text-gray-500">Type</span>
            <span className="text-gray-900 dark:text-white font-medium">{block.type}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
            <span className="text-gray-500">ID</span>
            <span className="text-gray-900 dark:text-white font-medium font-mono">{block.id.slice(0, 8)}...</span>
          </div>
          {block.meta?.createdAt && (
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800">
              <span className="text-gray-500">Created</span>
              <span className="text-gray-900 dark:text-white">
                {new Date(block.meta.createdAt).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Custom CSS
        </h4>
        
        <div>
          <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">
            Additional CSS Classes
          </label>
          <input
            type="text"
            placeholder="e.g. my-custom-class"
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">
            Add custom CSS classes for advanced styling
          </p>
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;
