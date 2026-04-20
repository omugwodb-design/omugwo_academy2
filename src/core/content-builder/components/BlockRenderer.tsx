import React from 'react';
import * as Lucide from 'lucide-react';
import { 
  GripVertical, Trash2, Copy, Plus, Type, FileText, Image, Video, 
  MousePointer, Quote, List, Minus, Layout, Star, Users, BarChart, 
  ArrowRight, Shield, Globe, Clock, CheckSquare, ChevronDown, 
  ChevronRight, Activity, Sparkles, Lightbulb
} from 'lucide-react';
const MapIcon = Lucide.Map;
const ListIcon = Lucide.List;
import type { UnifiedBlock, BlockStyles } from '../types/blocks';

interface BlockRendererProps {
  block: UnifiedBlock;
  isPreview?: boolean;
  isSelected?: boolean;
  onClick?: (block: UnifiedBlock) => void;
  onUpdate?: (blockId: string, updates: Partial<UnifiedBlock>) => void;
  onAddBlock?: (type: string, index: number) => void;
  isWrapped?: boolean;
}

// Convert block styles to CSS properties
const convertStylesToCSS = (styles?: BlockStyles, isWrapped?: boolean): React.CSSProperties => {
  if (!styles) return {};
  
  const css: React.CSSProperties = {
    // Typography
    fontFamily: styles.fontFamily,
    fontSize: styles.fontSize,
    fontWeight: styles.fontWeight,
    lineHeight: styles.lineHeight,
    letterSpacing: styles.letterSpacing,
    textAlign: styles.textAlign,
    textTransform: styles.textTransform,
    color: styles.textColor,
    
    // Colors & Backgrounds
    backgroundColor: styles.backgroundColor,
    backgroundImage: styles.backgroundImage ? `url(${styles.backgroundImage})` : undefined,
    backgroundSize: styles.backgroundSize,
    backgroundPosition: styles.backgroundPosition,
    backgroundRepeat: styles.backgroundRepeat,
    
    // Spacing
    padding: styles.padding?.all,
    paddingTop: styles.padding?.top,
    paddingRight: styles.padding?.right,
    paddingBottom: styles.padding?.bottom,
    paddingLeft: styles.padding?.left,
    margin: styles.margin?.all,
    marginTop: styles.margin?.top,
    marginRight: styles.margin?.right,
    marginBottom: styles.margin?.bottom,
    marginLeft: styles.margin?.left,
    gap: styles.gap,
    
    // Layout
    display: styles.display,
    flexDirection: styles.flexDirection,
    justifyContent: styles.justifyContent,
    alignItems: styles.alignItems,
    
    // Effects
    borderWidth: styles.borderWidth,
    borderColor: styles.borderColor,
    borderStyle: styles.borderStyle,
    borderRadius: styles.borderRadius,
    boxShadow: styles.boxShadow,
    opacity: styles.opacity,
    
    // Transforms
    transform: [
      styles.transform,
      styles.rotate ? `rotate(${styles.rotate}deg)` : '',
      styles.scale !== undefined ? `scale(${styles.scale})` : ''
    ].filter(Boolean).join(' ') || undefined,
    transition: styles.transition,
  };

  // Only apply positioning and sizing if it's NOT wrapped by VisualBlockWrapper
  if (!isWrapped) {
    css.width = styles.width === 'full' ? '100%' : styles.width;
    css.maxWidth = styles.maxWidth;
    css.minHeight = styles.minHeight;
    css.position = styles.position as any;
    css.left = styles.left;
    css.right = styles.right;
    css.top = styles.top;
    css.bottom = styles.bottom;
    css.zIndex = styles.zIndex;
  } else {
    // If it is wrapped, the inner element should take full space of the wrapper
    css.width = '100%';
    css.height = '100%';
  }

  return css;
};

// Text Block Component
const HeadingBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { text = 'Heading', level = 2 } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  const Tag = (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');
  
  if (isPreview) {
    return <Tag style={styles} className="font-bold">{text}</Tag>;
  }
  
  return (
    <Tag 
      style={styles} 
      className="font-bold outline-none focus:ring-2 focus:ring-primary-500 rounded px-1 -mx-1"
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) => onUpdate?.({ text: e.currentTarget.textContent })}
    >
      {text}
    </Tag>
  );
};

// Paragraph Block Component
const ParagraphBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { text = 'Start typing...' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  if (isPreview) {
    return <p style={styles} className="leading-relaxed whitespace-pre-wrap">{text}</p>;
  }
  
  return (
    <p 
      style={styles} 
      className="leading-relaxed outline-none focus:ring-2 focus:ring-primary-500 rounded px-1 -mx-1 whitespace-pre-wrap"
      contentEditable
      suppressContentEditableWarning
      onBlur={(e) => onUpdate?.({ text: e.currentTarget.textContent })}
    >
      {text}
    </p>
  );
};

// Image Block Component
const ImageBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { url = '', alt = '', caption = '' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <figure style={styles} className="w-full">
      {url ? (
        <img 
          src={url} 
          alt={alt} 
          className="w-full h-auto rounded-lg object-cover"
          style={{ maxHeight: '500px' }}
        />
      ) : (
        <div className="w-full h-64 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">No image selected</span>
        </div>
      )}
      {caption && (
        <figcaption className="text-center text-sm text-gray-500 mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

// Video Block Component
const VideoBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { url = '', provider = 'youtube', caption = '' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const getEmbedUrl = () => {
    if (!url) return '';
    if (provider === 'youtube') {
      const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)?.[1];
      return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
    }
    if (provider === 'vimeo') {
      const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
      return videoId ? `https://player.vimeo.com/video/${videoId}` : '';
    }
    return url;
  };
  
  return (
    <figure style={styles} className="w-full">
      {url ? (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
          <iframe
            src={getEmbedUrl()}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={caption || 'Embedded video'}
          />
        </div>
      ) : (
        <div className="w-full aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">No video URL provided</span>
        </div>
      )}
      {caption && (
        <figcaption className="text-center text-sm text-gray-500 mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

// Button Block Component
const ButtonBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { text = 'Click Here', url = '#', style = 'primary', target = '_self' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const buttonStyles = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-secondary-600 text-white hover:bg-secondary-700',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
    ghost: 'text-primary-600 hover:bg-primary-50',
  };
  
  return (
    <div style={styles} className="w-full">
      <a
        href={url}
        target={target}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${buttonStyles[style as keyof typeof buttonStyles] || buttonStyles.primary}`}
      >
        {text}
      </a>
    </div>
  );
};

// Quote Block Component
const QuoteBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { text = 'Quote text...', author = '' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <blockquote style={styles} className="border-l-4 border-primary-500 pl-6 my-8 py-2">
      <p 
        className="text-xl italic font-serif text-gray-800 dark:text-gray-200 mb-4 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ text: e.currentTarget.textContent })}
      >
        {text}
      </p>
      <footer 
        className="text-gray-500 font-medium outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ author: e.currentTarget.textContent })}
      >
        &mdash; {author}
      </footer>
    </blockquote>
  );
};

// List Block Component
const ListBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { items = ['Item 1', 'Item 2', 'Item 3'], style = 'bullet' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const Tag = style === 'ordered' ? 'ol' : 'ul';
  
  return (
    <Tag style={styles} className={`pl-6 my-6 space-y-2 ${style === 'bullet' ? 'list-disc' : style === 'ordered' ? 'list-decimal' : 'list-none'}`}>
      {items.map((item: string, i: number) => (
        <li 
          key={i} 
          className="text-gray-700 dark:text-gray-300 outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => {
            const newItems = [...items];
            newItems[i] = e.currentTarget.textContent || '';
            onUpdate?.({ items: newItems });
          }}
        >
          {item}
        </li>
      ))}
    </Tag>
  );
};

// Divider Block Component
const DividerBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean }> = ({ block, isPreview }) => {
  const styles = convertStylesToCSS(block.styles, !isPreview);
  return <hr style={styles} className="border-gray-200 dark:border-gray-700 my-8" />;
};

// Spacer Block Component
const SpacerBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { height = '40px' } = block.content;
  return <div style={{ height }} className="w-full" />;
};

// Table Block Component
const TableBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { headers = [], rows = [] } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="overflow-x-auto my-6">
      <table className="w-full border-collapse border border-gray-200 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800">
            {headers.map((header: string, i: number) => (
              <th key={i} className="border border-gray-200 dark:border-gray-700 px-4 py-2 text-left font-bold">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row: string[], i: number) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-800/50'}>
              {row.map((cell: string, j: number) => (
                <td key={j} className="border border-gray-200 dark:border-gray-700 px-4 py-2">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Code Block Component
const CodeBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { code = '', language = 'javascript' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="my-6 rounded-lg overflow-hidden">
      <div className="bg-gray-800 text-gray-400 px-4 py-1 text-xs font-mono flex justify-between items-center">
        <span>{language}</span>
      </div>
      <pre 
        className="p-6 bg-gray-900 rounded-2xl overflow-x-auto text-sm text-gray-300 font-mono outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ code: e.currentTarget.textContent })}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
};

// Embed Block Component
const EmbedBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { embedCode = '' } = block.content;
  return <div className="my-6" dangerouslySetInnerHTML={{ __html: embedCode }} />;
};

// Author Box Block Component
const AuthorBoxBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { name = 'Author Name', bio = '', avatar = '' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="flex flex-col md:flex-row items-center gap-6 p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 my-12">
      <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-4 border-white dark:border-gray-700 shadow-lg">
        <img src={avatar || 'https://ui-avatars.com/api/?name=Author&background=random'} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="text-center md:text-left">
        <h4 
          className="text-xl font-bold text-gray-900 dark:text-white mb-2 outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ name: e.currentTarget.textContent })}
        >
          {name}
        </h4>
        <p 
          className="text-gray-600 dark:text-gray-400 leading-relaxed outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ bio: e.currentTarget.textContent })}
        >
          {bio || 'Expert bio goes here...'}
        </p>
      </div>
    </div>
  );
};

// Related Posts Block Component
const RelatedPostsBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { heading = 'Related Posts', count = 3 } = block.content;
  return (
    <div className="my-12">
      <h3 
        className="text-2xl font-bold mb-6 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ heading: e.currentTarget.textContent })}
      >
        {heading}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-video bg-gray-100 rounded-xl mb-3 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-100 group-hover:scale-105 transition-transform duration-500" />
            </div>
            <h4 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">The future of maternal health in the digital age</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

// Newsletter Signup Block Component
const NewsletterSignupBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { heading = 'Subscribe', subheading = '', buttonText = 'Subscribe' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="p-10 bg-indigo-600 rounded-3xl text-white text-center my-12">
      <h3 
        className="text-3xl font-bold mb-3 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ heading: e.currentTarget.textContent })}
      >
        {heading}
      </h3>
      {subheading && (
        <p 
          className="text-indigo-100 mb-8 max-w-lg mx-auto outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ subheading: e.currentTarget.textContent })}
        >
          {subheading}
        </p>
      )}
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="flex-1 px-4 py-3 rounded-xl text-gray-900 outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button 
          className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ buttonText: e.currentTarget.textContent })}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

// Timeline Block Component
const TimelineBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Timeline', subtitle = '' } = block.content;
  const items = block.content.events || block.content.items || [
    { date: 'Step 1', title: 'Begin Journey', description: 'Description' }
  ];
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-12">
      <h3 
        className="text-2xl font-bold mb-2 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && <p className="text-gray-500 mb-8">{subtitle}</p>}
      <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700">
        {items.map((item: any, i: number) => (
          <div key={i} className="relative pl-16">
            <div className="absolute left-6 top-1.5 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900" />
            <div 
              className="text-sm font-bold text-primary-600 mb-1 outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], date: e.currentTarget.textContent };
                onUpdate?.({ events: newItems });
              }}
            >
              {item.date}
            </div>
            <h4 
              className="text-lg font-bold mb-1 outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], title: e.currentTarget.textContent };
                onUpdate?.({ events: newItems });
              }}
            >
              {item.title}
            </h4>
            <p 
              className="text-gray-600 dark:text-gray-400 outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], description: e.currentTarget.textContent };
                onUpdate?.({ events: newItems });
              }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bento Grid Block Component
const BentoGridBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = '', subtitle = '' } = block.content;
  const items = block.content.items || [];
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-12 px-4">
      <h3 
        className="text-4xl font-black text-center mb-4 outline-none tracking-tight"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && (
        <p 
          className="text-center text-gray-500 mb-12 max-w-2xl mx-auto text-lg outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ subtitle: e.currentTarget.textContent })}
        >
          {subtitle}
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {items.map((item: any, i: number) => (
          <div 
            key={item.id || i} 
            className={`
              relative p-8 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:scale-[1.02] min-h-[280px] flex flex-col justify-end group shadow-sm
              ${item.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                item.size === 'medium' ? 'md:col-span-2' : 
                'md:col-span-1'}
              ${item.variant === 'primary' ? 'bg-primary-600 text-white shadow-xl shadow-primary-500/20' : 
                item.variant === 'dark' ? 'bg-gray-900 text-white' : 
                'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700'}
            `}
            style={item.fields?.backgroundColor ? { backgroundColor: item.fields.backgroundColor } : {}}
          >
            <div className="relative z-10">
              <div className="mb-6">
                <div className={`inline-flex p-4 rounded-2xl ${item.variant === 'primary' ? 'bg-white/20' : 'bg-primary-50 dark:bg-primary-900/30'}`}>
                  <span 
                    className="text-3xl outline-none"
                    contentEditable={!isPreview}
                    suppressContentEditableWarning
                    onBlur={(e) => {
                      const newItems = [...items];
                      newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, icon: e.currentTarget.textContent } };
                      onUpdate?.({ items: newItems });
                    }}
                  >
                    {item.fields?.icon || '⭐'}
                  </span>
                </div>
              </div>
              <h4 
                className="text-2xl font-black mb-3 outline-none leading-tight"
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, title: e.currentTarget.textContent } };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.fields?.title}
              </h4>
              <p 
                className={`text-sm opacity-80 leading-relaxed outline-none font-medium ${item.variant === 'primary' ? 'text-primary-50' : 'text-gray-500'}`}
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, description: e.currentTarget.textContent } };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.fields?.description}
              </p>
            </div>
            {item.variant === 'primary' && (
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Comparison Block Component
const ComparisonBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = '', subtitle = '' } = block.content;
  const options = block.content.options || [
    { name: 'Option A', features: ['Feature 1', 'Feature 2'] },
    { name: 'Option B', features: ['Feature 1', 'Feature 2'] }
  ];
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-12">
      <h3 
        className="text-3xl font-bold text-center mb-2 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && <p className="text-center text-gray-500 mb-12">{subtitle}</p>}
      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
        {options.map((option: any, i: number) => (
          <div key={i} className={`p-8 rounded-3xl border ${i === 1 ? 'bg-primary-50 border-primary-100 shadow-xl' : 'bg-white border-gray-100 shadow-sm'}`}>
            <h4 
              className="text-xl font-bold mb-6 text-primary-600 uppercase tracking-wider outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newOptions = [...options];
                newOptions[i] = { ...newOptions[i], name: e.currentTarget.textContent };
                onUpdate?.({ options: newOptions });
              }}
            >
              {option.name}
            </h4>
            <ul className="space-y-4">
              {option.features?.map((feat: string, j: number) => (
                <li key={j} className="flex items-start gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckSquare className="w-3 h-3" />
                  </div>
                  <span 
                    className="outline-none flex-1"
                    contentEditable={!isPreview}
                    suppressContentEditableWarning
                    onBlur={(e) => {
                      const newOptions = [...options];
                      const newFeatures = [...(option.features || [])];
                      newFeatures[j] = e.currentTarget.textContent || '';
                      newOptions[i] = { ...newOptions[i], features: newFeatures };
                      onUpdate?.({ options: newOptions });
                    }}
                  >
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// Map Block Component
const MapBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = '', address = 'Lagos, Nigeria' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-8">
      {title && <h3 className="text-2xl font-bold mb-4">{title}</h3>}
      <div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden relative border border-gray-200">
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <p className="font-bold text-lg text-gray-600 mb-1">{address}</p>
            <p className="text-sm">[Interactive Google Map Embedded Here]</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reading Progress Block Component
const ReadingProgressBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  return (
    <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden my-4">
      <div className="h-full bg-primary-600 w-1/3" />
    </div>
  );
};

// Breadcrumb Block Component
const BreadcrumbBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { current = 'Current Page' } = block.content;
  return (
    <div className="flex items-center gap-2 text-sm text-gray-500 my-4">
      <span>Home</span>
      <ChevronRight className="w-4 h-4" />
      <span>Blog</span>
      <ChevronRight className="w-4 h-4" />
      <span className="text-gray-900 dark:text-white font-medium">{current}</span>
    </div>
  );
};

// Table of Contents Block Component
const TableOfContentsBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Table of Contents' } = block.content;
  const items = (block.content as any).items || [
    { text: 'Section 1', href: '#' },
    { text: 'Section 2', href: '#' }
  ];
  
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-[2rem] my-8 shadow-sm">
      <h4 className="text-xl font-black mb-6 flex items-center gap-3 text-gray-900 dark:text-white outline-none">
        <div className="p-2 bg-primary-500 rounded-xl text-white">
          <ListIcon className="w-5 h-5" />
        </div>
        <span
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
        >
          {title}
        </span>
      </h4>
      <div className="space-y-3">
        {items.map((item: any, i: number) => (
          <div 
            key={i} 
            className="group flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer pl-4 border-l-2 border-transparent hover:border-primary-600 transition-all"
          >
            <span
              className="outline-none flex-1 font-medium"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], text: e.currentTarget.textContent };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.text}
            </span>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </div>
        ))}
      </div>
    </div>
  );
};

// Checklist Block Component
const ChecklistBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Action Items' } = block.content;
  const items = block.content.items || [];
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-6">
      {title && (
        <h3 
          className="text-3xl font-bold mb-4 outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
        >
          {title}
        </h3>
      )}
      <div className="space-y-3">
        {items.map((item: any, i: number) => (
          <div key={i} className="flex items-start gap-3 p-4 bg-white dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 transition-colors ${item.checked ? 'bg-emerald-500 text-white' : 'border-2 border-gray-200 dark:border-gray-600'}`}>
              {item.checked && <CheckSquare className="w-4 h-4" />}
            </div>
            <span className={`leading-relaxed ${item.checked ? 'text-gray-400 line-through' : 'text-gray-700 dark:text-gray-300'}`}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProTipBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { 
    title = 'Pro Tip', 
    content = 'Add your tip here...', 
    primaryColor = '#4f46e5', 
    secondaryColor = '#4338ca',
    textColor = '#ffffff',
    icon = 'Lightbulb',
    iconColor = '#fde047',
    iconBgColor = 'rgba(255, 255, 255, 0.2)'
  } = block.content;
  
  const bgStyle = {
    background: primaryColor && secondaryColor 
      ? `linear-gradient(to bottom right, ${primaryColor}, ${secondaryColor})` 
      : primaryColor || 'linear-gradient(to bottom right, #4f46e5, #4338ca)',
    color: textColor
  };

  // Dynamically get icon component
  const IconComponent = (Lucide as any)[icon || 'Lightbulb'] || Lucide.Lightbulb;

  return (
    <div style={bgStyle} className="p-10 rounded-[2.5rem] my-8 relative overflow-hidden shadow-2xl shadow-primary-500/20 group">
      <Sparkles className="absolute top-4 right-4 w-16 h-16 opacity-20 group-hover:scale-125 transition-transform duration-700" />
      <div className="flex items-center gap-3 mb-6">
        <div style={{ backgroundColor: iconBgColor }} className="p-2 rounded-xl backdrop-blur-sm">
          <IconComponent style={{ color: iconColor }} className="w-6 h-6" />
        </div>
        <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Pro Tip</span>
      </div>
      <h3 
        className="text-3xl font-black mb-4 outline-none leading-tight"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      <div 
        className="text-lg opacity-90 leading-relaxed outline-none font-medium"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ content: e.currentTarget.textContent })}
      >
        {content}
      </div>
    </div>
  );
};


// Hero Block Component
const HeroBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { 
    heading = 'Hero Heading', 
    subheading = 'Subheading text goes here',
    ctaText = 'Get Started',
    ctaUrl = '#',
    backgroundImage = ''
  } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div 
      style={{
        ...styles,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
      }}
      className="relative py-20 px-8 text-center bg-gray-900"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 
          className="text-4xl md:text-6xl font-bold text-white mb-4 outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ heading: e.currentTarget.textContent })}
        >
          {heading}
        </h1>
        <p 
          className="text-xl text-gray-300 mb-8 outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ subheading: e.currentTarget.textContent })}
        >
          {subheading}
        </p>
        <button 
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors outline-none"
          contentEditable={!isPreview}
          suppressContentEditableWarning
          onBlur={(e) => onUpdate?.({ ctaText: e.currentTarget.textContent })}
        >
          {ctaText}
        </button>
      </div>
    </div>
  );
};

// Features Block Component
const FeaturesBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const items = block.content.items || [];
  const layout = block.content.layout || { columns: 3, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const spacingMap: Record<string, string> = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-16 px-8">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns || 3} ${spacingMap[layout.spacing] || 'gap-8'} max-w-6xl mx-auto`}>
        {items.map((item: any, i: number) => (
          <div key={item.id || i} className="text-center p-6 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <span className="text-2xl">{item.fields?.icon || '🚀'}</span>
            </div>
            <h3 
              className="text-xl font-bold mb-2 text-gray-900 dark:text-white outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, title: e.currentTarget.textContent } };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.fields?.title}
            </h3>
            <p 
              className="text-gray-600 dark:text-gray-400 outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, description: e.currentTarget.textContent } };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.fields?.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Testimonials Block Component
const TestimonialsBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const items = block.content.items || [];
  const layout = block.content.layout || { columns: 2, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const spacingMap: Record<string, string> = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-16 px-8 bg-gray-50 dark:bg-gray-900">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns || 2} ${spacingMap[layout.spacing] || 'gap-8'} max-w-6xl mx-auto`}>
        {items.map((item: any, i: number) => (
          <div key={item.id || i} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, starIndex) => (
                <Star key={starIndex} className={`w-4 h-4 ${starIndex < (item.fields?.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
              ))}
            </div>
            <p 
              className="text-gray-700 dark:text-gray-300 italic mb-6 text-lg leading-relaxed outline-none"
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, quote: e.currentTarget.textContent } };
                onUpdate?.({ items: newItems });
              }}
            >
              &ldquo;{item.fields?.quote}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                <img src={item.fields?.avatar || `https://ui-avatars.com/api/?name=${item.fields?.author}&background=random`} alt="" />
              </div>
              <div>
                <p 
                  className="font-bold text-gray-900 dark:text-white outline-none"
                  contentEditable={!isPreview}
                  suppressContentEditableWarning
                  onBlur={(e) => {
                    const newItems = [...items];
                    newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, author: e.currentTarget.textContent } };
                    onUpdate?.({ items: newItems });
                  }}
                >
                  {item.fields?.author}
                </p>
                <p 
                  className="text-sm text-gray-500 outline-none"
                  contentEditable={!isPreview}
                  suppressContentEditableWarning
                  onBlur={(e) => {
                    const newItems = [...items];
                    newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, role: e.currentTarget.textContent } };
                    onUpdate?.({ items: newItems });
                  }}
                >
                  {item.fields?.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Tabs Block Component
const TabsBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Table of Contents' } = block.content;
  const items = block.content.items || [];
  const [activeTab, setActiveTab] = React.useState(0);
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="my-10 px-4">
      <h3 
        className="text-xl font-bold mb-4 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      <div className="flex border-b border-gray-100 dark:border-gray-800 mb-6 overflow-x-auto fancy-scrollbar">
        {items.map((item: any, i: number) => (
          <div key={item.id || i} className="relative group">
            <button
              onClick={() => setActiveTab(i)}
              className={`px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap outline-none ${activeTab === i ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], title: e.currentTarget.textContent };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.title}
            </button>
          </div>
        ))}
      </div>
      <div 
        className="p-8 bg-gray-50/50 dark:bg-gray-800/30 rounded-3xl min-h-[150px] outline-none leading-relaxed text-gray-600 dark:text-gray-400"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => {
          const newItems = [...items];
          newItems[activeTab] = { ...newItems[activeTab], content: e.currentTarget.textContent };
          onUpdate?.({ items: newItems });
        }}
      >
        {items[activeTab]?.content || `Content for ${items[activeTab]?.title || 'tab'} goes here...`}
      </div>
    </div>
  );
};

// Accordion Block Component
const AccordionBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Frequently Asked Questions' } = block.content;
  const items = block.content.items || [];
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="my-10 px-4">
      <h3 
        className="text-2xl font-bold mb-8 outline-none text-center"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      <div className="space-y-4 max-w-3xl mx-auto">
        {items.map((item: any, i: number) => (
          <div key={item.id || i} className="border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm bg-white dark:bg-gray-900 group">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors outline-none"
            >
              <span 
                className="outline-none"
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onClick={(e) => e.stopPropagation()}
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], title: e.currentTarget.textContent };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.title}
              </span>
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-primary-600' : 'text-gray-400'}`} />
            </button>
            {openIndex === i && (
              <div 
                className="p-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-gray-800/50 bg-gray-50/30 dark:bg-gray-800/20 outline-none"
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], content: e.currentTarget.textContent };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Pricing Block Component
const PricingBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const items = block.content.items || [];
  const layout = block.content.layout || { columns: 3, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  const spacingMap: Record<string, string> = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-20 px-8">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns || 3} ${spacingMap[layout.spacing] || 'gap-8'} max-w-7xl mx-auto`}>
        {items.map((item: any, i: number) => (
          <div
            key={item.id || i}
            className={`
              p-10 rounded-[2.5rem] text-center flex flex-col transition-all duration-500
              ${item.fields?.highlighted 
                ? 'bg-primary-600 text-white scale-105 shadow-2xl shadow-primary-600/30' 
                : 'bg-white dark:bg-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700'}
            `}
          >
            <h3 
              className={`text-xl font-black mb-4 uppercase tracking-widest outline-none ${item.fields?.highlighted ? 'text-primary-100' : 'text-primary-600'}`}
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, name: e.currentTarget.textContent } };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.fields?.name}
            </h3>
            <div className="mb-8">
              <span 
                className={`text-6xl font-black outline-none ${item.fields?.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'}`}
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, price: e.currentTarget.textContent } };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.fields?.price}
              </span>
              <span 
                className={`text-lg outline-none ${item.fields?.highlighted ? 'text-primary-100' : 'text-gray-400'}`}
                contentEditable={!isPreview}
                suppressContentEditableWarning
                onBlur={(e) => {
                  const newItems = [...items];
                  newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, period: e.currentTarget.textContent } };
                  onUpdate?.({ items: newItems });
                }}
              >
                {item.fields?.period}
              </span>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {(item.fields?.features || []).map((feature: string, featureIndex: number) => (
                <li key={featureIndex} className={`flex items-center gap-3 text-sm font-medium ${item.fields?.highlighted ? 'text-primary-50' : 'text-gray-600 dark:text-gray-300'}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.fields?.highlighted ? 'bg-primary-500 text-white' : 'bg-primary-50 text-primary-600'}`}>
                    <CheckSquare className="w-3 h-3" />
                  </div>
                  <span 
                    className="outline-none flex-1 text-left"
                    contentEditable={!isPreview}
                    suppressContentEditableWarning
                    onBlur={(e) => {
                      const newItems = [...items];
                      const newFeatures = [...(item.fields.features || [])];
                      newFeatures[featureIndex] = e.currentTarget.textContent || '';
                      newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, features: newFeatures } };
                      onUpdate?.({ items: newItems });
                    }}
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            
            <button
              className={`
                w-full py-5 px-8 rounded-2xl font-black text-sm tracking-widest uppercase transition-all duration-300
                ${item.fields?.highlighted 
                  ? 'bg-white text-primary-600 hover:shadow-lg hover:scale-105 active:scale-95' 
                  : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow-lg hover:scale-105 active:scale-95'}
              `}
              contentEditable={!isPreview}
              suppressContentEditableWarning
              onBlur={(e) => {
                const newItems = [...items];
                newItems[i] = { ...newItems[i], fields: { ...newItems[i].fields, buttonText: e.currentTarget.textContent } };
                onUpdate?.({ items: newItems });
              }}
            >
              {item.fields?.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// CTA Block Component
const CTABlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { heading = 'Ready to start?', buttonText = 'Sign Up Now', buttonUrl = '#' } = block.content;
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="py-16 px-8 text-center bg-primary-50 dark:bg-primary-900/20">
      <h2 
        className="text-3xl font-bold mb-6 outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ heading: e.currentTarget.textContent })}
      >
        {heading}
      </h2>
      <button 
        className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors outline-none"
        contentEditable={!isPreview}
        suppressContentEditableWarning
        onBlur={(e) => onUpdate?.({ buttonText: e.currentTarget.textContent })}
      >
        {buttonText}
      </button>
    </div>
  );
};

// Container Block Component (with children)
const ContainerBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean }> = ({ block, isPreview }) => {
  const styles = convertStylesToCSS(block.styles, !isPreview);
  
  return (
    <div style={styles} className="w-full">
      {block.children?.map((childBlock) => (
        <BlockRenderer 
          key={childBlock.id} 
          block={childBlock} 
          isPreview={isPreview}
        />
      ))}
    </div>
  );
};

// Main Block Renderer Component
export const BlockRenderer: React.FC<BlockRendererProps> = ({
  block: _block,
  isPreview = false,
  isSelected = false,
  onClick,
  onUpdate,
  isWrapped = false,
}) => {
  // If this BlockRenderer is wrapped in VisualBlockWrapper, we strip positional 
  // styles so that they aren't double-applied (because the wrapper handles them).
  const block = isWrapped && _block.styles ? {
    ..._block,
    styles: {
      ..._block.styles,
      position: undefined,
      left: undefined,
      top: undefined,
      right: undefined,
      bottom: undefined,
      zIndex: undefined,
    }
  } : _block;

  const handleClick = (e: React.MouseEvent) => {
    if (!isPreview && onClick) {
      e.stopPropagation();
      onClick(block);
    }
  };

  const renderBlock = () => {
    const handleBlockUpdate = (updates: any) => {
      onUpdate?.(block.id, { content: { ...block.content, ...updates } });
    };

    switch (block.type) {
      case 'heading':
        return <HeadingBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'paragraph':
        return <ParagraphBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'image':
        return <ImageBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'video':
        return <VideoBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'button':
        return <ButtonBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'quote':
        return <QuoteBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'list':
        return <ListBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'divider':
        return <DividerBlock block={block} isPreview={isPreview} />;
      case 'spacer':
        return <SpacerBlock block={block} />;
      case 'table':
        return <TableBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'code':
        return <CodeBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'embed':
        return <EmbedBlock block={block} />;
      case 'author_box':
      case 'author_profile':
        return <AuthorBoxBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'related_posts':
        return <RelatedPostsBlock block={block} />;
      case 'newsletter_signup':
        return <NewsletterSignupBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'timeline':
        return <TimelineBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'bento_grid':
        return <BentoGridBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'comparison':
        return <ComparisonBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'map':
        return <MapBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'hero':
        return <HeroBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'reading_progress':
        return <ReadingProgressBlock block={block} />;
      case 'breadcrumb':
        return <BreadcrumbBlock block={block} />;
      case 'table_of_contents':
        return <TableOfContentsBlock block={block} />;
      case 'pro_tip':
        return <ProTipBlock block={block} />;
      case 'checklist':
        return <ChecklistBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;

      case 'features':
        return <FeaturesBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'testimonials':
        return <TestimonialsBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'pricing':
        return <PricingBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'cta':
        return <CTABlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'poll':
        return <div className="p-8 bg-gray-50 rounded-xl text-center">Interactive Poll Block</div>;
      case 'tabs':
        return <TabsBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'accordion':
        return <AccordionBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'container':
      case 'columns':
      case 'grid':
        return <ContainerBlock block={block} isPreview={isPreview} />;
      default:
        return (
          <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-500">
            Unknown block type: {block.type}
          </div>
        );
    }
  };

  if (isPreview) {
    return <div className="block-renderer" style={convertStylesToCSS(block.styles, isWrapped)}>{renderBlock()}</div>;
  }

  return (
    <div
      onClick={handleClick}
      style={convertStylesToCSS(block.styles, isWrapped)}
      className={`
        block-renderer relative group cursor-pointer transition-all duration-200
        ${isSelected ? 'ring-2 ring-primary-500 ring-offset-2' : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-1'}
        rounded-lg
      `}
    >
      {renderBlock()}
      
      {/* Block label overlay */}
      <div className="
        absolute -top-3 left-2 px-2 py-0.5 
        bg-primary-600 text-white text-xs rounded 
        opacity-0 group-hover:opacity-100 
        transition-opacity duration-200
        pointer-events-none
        z-10
      ">
        {block.type}
      </div>
      
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute -top-3 right-2 px-2 py-0.5 bg-primary-600 text-white text-xs rounded z-10">
          Selected
        </div>
      )}
    </div>
  );
};

export default BlockRenderer;
