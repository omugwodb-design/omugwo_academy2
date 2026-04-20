import React from 'react';
import { useBuilder } from '../store/builderStore';
import { 
  Type, Palette, Layout, MousePointer, Box,
  ChevronDown, ChevronRight, Image, Link, Settings, X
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
    <div className={`w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 h-full flex flex-col shadow-2xl z-40 ${className}`}>
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-800/20">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
              <Box className="w-4 h-4 text-primary-600" />
            </div>
            <h2 className="font-bold text-gray-900 dark:text-white capitalize tracking-tight">
              {selectedBlock.type.replace(/_/g, ' ')}
            </h2>
          </div>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
            <Settings className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400 uppercase tracking-widest">
          <span>Block ID:</span>
          <span className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded italic lowercase">{selectedBlockId?.slice(0, 8)}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-2 pt-2 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-1.5 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all relative ${
                isActive
                  ? 'text-primary-600'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'scale-110' : ''} transition-transform`} />
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary-600 rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-5 space-y-6">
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
    </div>
  );
};

// Content Tab
const ContentTab: React.FC<{ block: any; onUpdate: (content: any) => void }> = ({ block, onUpdate }) => {
  const contentFields: Record<string, { label: string; type: 'text' | 'textarea' | 'url' | 'number' | 'select' | 'color' | 'icon' }> = {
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
    title: { label: 'Title', type: 'text' },
    subtitle: { label: 'Subtitle', type: 'text' },
    description: { label: 'Description', type: 'textarea' },
    name: { label: 'Name', type: 'text' },
    price: { label: 'Price', type: 'text' },
    period: { label: 'Period (e.g. /mo)', type: 'text' },
    ctaText: { label: 'CTA Text', type: 'text' },
    ctaUrl: { label: 'CTA URL', type: 'url' },
    bio: { label: 'Bio', type: 'textarea' },
    embedCode: { label: 'Embed Code', type: 'textarea' },
    code: { label: 'Code', type: 'textarea' },
    language: { label: 'Language', type: 'text' },
    address: { label: 'Address', type: 'text' },
    date: { label: 'Date/Label', type: 'text' },
    label: { label: 'Label', type: 'text' },
    placeholder: { label: 'Placeholder', type: 'text' },
    icon: { label: 'Icon (Lucide name)', type: 'text' },
    iconColor: { label: 'Icon Color', type: 'color' },
    iconBgColor: { label: 'Icon Bg Color', type: 'color' },
    innerBgColor: { label: 'Inner Color', type: 'color' },
    innerTextColor: { label: 'Inner Text Color', type: 'color' },
    primaryColor: { label: 'Primary Color', type: 'color' },
    secondaryColor: { label: 'Secondary Color', type: 'color' },
    accentColor: { label: 'Accent Color', type: 'color' },
    authorImage: { label: 'Author Image URL', type: 'url' },
    avatar: { label: 'Avatar URL', type: 'url' },
    imageUrl: { label: 'Image URL', type: 'url' },
  };

  const renderField = (key: string, value: any, onChange: (val: any) => void) => {
    const field = contentFields[key];
    if (!field && typeof value !== 'object') return null;

    if (Array.isArray(value)) {
      return (
        <div key={key} className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{key} Items</h4>
          {value.map((item, index) => (
            <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400">Item #{index + 1}</span>
                <button 
                  onClick={() => {
                    const newValue = [...value];
                    newValue.splice(index, 1);
                    onChange(newValue);
                  }}
                  className="text-red-500 hover:text-red-600 p-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              {Object.entries(item).map(([iKey, iValue]) => {
                if (iKey === 'fields' && typeof iValue === 'object' && iValue !== null) {
                  return Object.entries(iValue).map(([fKey, fValue]) => (
                    renderField(fKey, fValue, (newVal) => {
                      const newValue = [...value];
                      newValue[index] = { ...item, fields: { ...iValue, [fKey]: newVal } };
                      onChange(newValue);
                    })
                  ));
                }
                if (typeof iValue === 'object') return null;
                return renderField(iKey, iValue, (newVal) => {
                  const newValue = [...value];
                  newValue[index] = { ...item, [iKey]: newVal };
                  onChange(newValue);
                });
              })}
            </div>
          ))}
          <button 
            onClick={() => onChange([...value, { id: Math.random().toString(36).substr(2, 9), title: 'New Item', content: 'New Content', fields: {} }])}
            className="w-full py-2 px-3 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-xs text-gray-500 hover:border-primary-500 hover:text-primary-500 transition-all font-bold"
          >
            + Add {key.slice(0, -1)}
          </button>
        </div>
      );
    }

    if (!field) return null;

    return (
      <div key={key}>
        <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-tight">
          {field.label}
        </label>
        {field.type === 'textarea' ? (
          <textarea
            value={value as string}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.currentTarget.value)}
            rows={3}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
        ) : field.type === 'color' ? (
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={value as string || '#000000'}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.value)}
              className="w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700 cursor-pointer overflow-hidden p-0"
            />
            <input
              type="text"
              value={value as string || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.value)}
              className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-mono"
            />
          </div>
        ) : (
          <input
            type={field.type === 'number' ? 'number' : 'text'}
            value={value as string}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.currentTarget.value)}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {Object.entries(block.content).map(([key, value]) => renderField(key, value, (val) => onUpdate({ [key]: val })))}

      {/* Quick Actions */}
      <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
          Quick Actions
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {block.type === 'image' && (
            <button className="flex items-center justify-center gap-2 px-3 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/20 transition-all">
              <Image className="w-4 h-4" />
              Replace
            </button>
          )}
          <button className="flex items-center justify-center gap-2 px-3 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/20 transition-all">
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

      {/* Background Section */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Background
        </h4>
        
        <div className="space-y-4">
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
                className="flex-1 px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs px-2"
              />
              <button
                onClick={() => onUpdate({ backgroundColor: undefined })}
                className="px-2 py-1.5 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
              >
                Clear
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5 flex items-center gap-2">
              <Image className="w-3 h-3" />
              Background Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="https://..."
                value={styles.backgroundImage || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ backgroundImage: e.currentTarget.value })}
                className="flex-1 px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
              />
              {styles.backgroundImage && (
                <button
                  onClick={() => onUpdate({ backgroundImage: undefined })}
                  className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded border border-red-100"
                >
                   <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {styles.backgroundImage && (
            <div className="grid grid-cols-2 gap-3 pb-2">
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Size</label>
                <select
                  value={styles.backgroundSize || 'cover'}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ backgroundSize: e.currentTarget.value })}
                  className="w-full px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
                >
                  <option value="cover">Cover</option>
                  <option value="contain">Contain</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Position</label>
                <select
                  value={styles.backgroundPosition || 'center'}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate({ backgroundPosition: e.currentTarget.value })}
                  className="w-full px-2 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-xs"
                >
                  <option value="center">Center</option>
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                </select>
              </div>
            </div>
          )}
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
  const meta = block.meta || {};
  const { updateBlock } = useBuilder();

  const handleLayoutModeToggle = (mode: 'structured' | 'freeform') => {
    updateBlock(block.id, { 
      meta: { ...meta, layoutMode: mode },
      styles: { 
        ...styles, 
        position: mode === 'freeform' ? 'absolute' : 'relative',
        left: mode === 'freeform' ? (styles.left || '0px') : undefined,
        top: mode === 'freeform' ? (styles.top || '0px') : undefined,
      } 
    });
  };

  return (
    <div className="space-y-4">
      {/* Layout Mode Canvas Controls */}
      <div>
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Design Canvas Mode
        </h4>
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1 mb-4">
          <button
            onClick={() => handleLayoutModeToggle('structured')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
              meta.layoutMode !== 'freeform'
                ? 'bg-white dark:bg-gray-700 text-primary-600 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            Structured
          </button>
          <button
            onClick={() => handleLayoutModeToggle('freeform')}
            className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
              meta.layoutMode === 'freeform'
                ? 'bg-white dark:bg-gray-700 text-primary-600 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            Freeform
          </button>
        </div>

        {meta.layoutMode === 'freeform' && (
          <div className="grid grid-cols-2 gap-3 mb-4 pt-3 border-t border-gray-200 dark:border-gray-800">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">X Position</label>
              <input
                type="text"
                value={styles.left || '0px'}
                onChange={(e) => onUpdate({ left: e.currentTarget.value })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Y Position</label>
              <input
                type="text"
                value={styles.top || '0px'}
                onChange={(e) => onUpdate({ top: e.currentTarget.value })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1.5">Z-Index</label>
              <input
                type="number"
                value={styles.zIndex || 0}
                onChange={(e) => onUpdate({ zIndex: parseInt(e.currentTarget.value) })}
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
              />
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
          Dimensions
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
