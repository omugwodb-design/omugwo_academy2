import React from 'react';
import { 
  GripVertical, Trash2, Copy, Plus, Type, FileText, Image, Video, 
  MousePointer, Quote, List, Minus, Layout, Star, Users, BarChart, 
  ArrowRight, Shield, Globe, Clock, CheckSquare, ChevronDown, 
  Map as MapIcon, ChevronRight, List as ListIcon, Activity, Sparkles, Lightbulb
} from 'lucide-react';
import type { UnifiedBlock, BlockStyles } from '../types/blocks';

interface BlockRendererProps {
  block: UnifiedBlock;
  isPreview?: boolean;
  isSelected?: boolean;
  onClick?: (block: UnifiedBlock) => void;
  onUpdate?: (blockId: string, updates: Partial<UnifiedBlock>) => void;
  onAddBlock?: (type: string, index: number) => void;
}

// Convert block styles to CSS properties
const convertStylesToCSS = (styles?: BlockStyles): React.CSSProperties => {
  if (!styles) return {};
  
  return {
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
    width: styles.width === 'full' ? '100%' : styles.width,
    maxWidth: styles.maxWidth,
    minHeight: styles.minHeight,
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
    
    // Advanced
    zIndex: styles.zIndex,
    overflow: styles.overflow,
    position: styles.position,
    transform: styles.transform,
    transition: styles.transition,
  };
};

// Text Block Component
const HeadingBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { text = 'Heading', level = 2 } = block.content;
  const styles = convertStylesToCSS(block.styles);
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
  const styles = convertStylesToCSS(block.styles);
  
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
const ImageBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { url = '', alt = '', caption = '' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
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
const VideoBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { url = '', provider = 'youtube', caption = '' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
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
const ButtonBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { text = 'Click Here', url = '#', style = 'primary', target = '_self' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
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
const QuoteBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { text = 'Quote text...', author = '' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <blockquote style={styles} className="border-l-4 border-primary-500 pl-6 py-2 my-4">
      <p className="text-lg italic text-gray-700 dark:text-gray-300">&ldquo;{text}&rdquo;</p>
      {author && (
        <cite className="block mt-2 text-sm text-gray-500 not-italic">
          &mdash; {author}
        </cite>
      )}
    </blockquote>
  );
};

// List Block Component
const ListBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { items = ['Item 1', 'Item 2', 'Item 3'], style = 'bullet' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  const ListTag = style === 'ordered' ? 'ol' : 'ul';
  const listStyles = style === 'bullet' ? 'list-disc' : style === 'ordered' ? 'list-decimal' : 'list-none';
  
  return (
    <ListTag style={styles} className={`${listStyles} pl-6 space-y-2`}>
      {items.map((item: string, index: number) => (
        <li key={index} className="text-gray-700 dark:text-gray-300">{item}</li>
      ))}
    </ListTag>
  );
};

// Divider Block Component
const DividerBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const styles = convertStylesToCSS(block.styles);
  return <hr style={styles} className="border-gray-200 dark:border-gray-700 my-8" />;
};

// Spacer Block Component
const SpacerBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { height = '40px' } = block.content;
  return <div style={{ height }} className="w-full" />;
};

// Table Block Component
const TableBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { headers = [], rows = [] } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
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
const CodeBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { code = '', language = 'javascript' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="my-6 rounded-lg overflow-hidden">
      <div className="bg-gray-800 text-gray-400 px-4 py-1 text-xs font-mono flex justify-between items-center">
        <span>{language}</span>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto font-mono text-sm leading-relaxed">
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
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="flex flex-col md:flex-row items-center gap-6 p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 my-12">
      <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-4 border-white dark:border-gray-700 shadow-lg">
        <img src={avatar || 'https://ui-avatars.com/api/?name=Author&background=random'} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="text-center md:text-left">
        <h4 
          className="text-xl font-bold text-gray-900 dark:text-white mb-2 outline-none"
          contentEditable={!isPreview}
          onBlur={(e) => onUpdate?.({ name: e.currentTarget.textContent })}
        >
          {name}
        </h4>
        <p 
          className="text-gray-600 dark:text-gray-400 leading-relaxed outline-none"
          contentEditable={!isPreview}
          onBlur={(e) => onUpdate?.({ bio: e.currentTarget.textContent })}
        >
          {bio || 'Expert bio goes here...'}
        </p>
      </div>
    </div>
  );
};

// Related Posts Block Component
const RelatedPostsBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { heading = 'Related Posts', count = 3 } = block.content;
  return (
    <div className="my-12">
      <h3 className="text-2xl font-bold mb-6">{heading}</h3>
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
const NewsletterSignupBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { heading = 'Subscribe', subheading = '', buttonText = 'Subscribe' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="p-10 bg-indigo-600 rounded-3xl text-white text-center my-12">
      <h3 className="text-3xl font-bold mb-3">{heading}</h3>
      {subheading && <p className="text-indigo-100 mb-8 max-w-lg mx-auto">{subheading}</p>}
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="flex-1 px-4 py-3 rounded-xl text-gray-900 outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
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
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="py-12">
      <h3 
        className="text-2xl font-bold mb-2 outline-none"
        contentEditable={!isPreview}
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && <p className="text-gray-500 mb-8">{subtitle}</p>}
      <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-700">
        {items.map((item: any, i: number) => (
          <div key={i} className="relative pl-16">
            <div className="absolute left-6 top-1.5 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-900" />
            <div className="text-sm font-bold text-primary-600 mb-1">{item.date}</div>
            <h4 className="text-lg font-bold mb-1">{item.title}</h4>
            <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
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
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="py-12">
      <h3 
        className="text-3xl font-bold text-center mb-2 outline-none"
        contentEditable={!isPreview}
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && <p className="text-center text-gray-500 mb-12">{subtitle}</p>}
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-auto md:h-[500px]">
        {items.slice(0, 4).map((item: any, i: number) => (
          <div key={i} className={`
            p-8 rounded-3xl flex flex-col justify-end transition-all
            ${i === 0 ? 'md:col-span-2 md:row-span-2 bg-gray-100 dark:bg-gray-800' : 
              i === 1 ? 'md:col-span-2 bg-primary-600 text-white' : 
              i === 2 ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-emerald-100 dark:bg-emerald-900/30'}
          `}>
            <h4 className="text-xl font-bold mb-2">{item.title}</h4>
            <p className="text-sm opacity-80">{item.description}</p>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-4 py-20 border-2 border-dashed border-gray-200 rounded-3xl flex items-center justify-center text-gray-400">
            Add bento items in the sidebar
          </div>
        )}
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
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="py-12">
      <h3 
        className="text-3xl font-bold text-center mb-2 outline-none"
        contentEditable={!isPreview}
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      {subtitle && <p className="text-center text-gray-500 mb-12">{subtitle}</p>}
      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
        {options.map((option: any, i: number) => (
          <div key={i} className={`p-8 rounded-3xl border ${i === 1 ? 'bg-primary-50 border-primary-100' : 'bg-white border-gray-100'}`}>
            <h4 className="text-xl font-bold mb-6 text-primary-600 uppercase tracking-wider">{option.name}</h4>
            <ul className="space-y-4">
              {option.features?.map((feat: string, j: number) => (
                <li key={j} className="flex items-start gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckSquare className="w-3 h-3" />
                  </div>
                  <span>{feat}</span>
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
const MapBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { title = '', address = 'Lagos, Nigeria' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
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
const ReadingProgressBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  return (
    <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden my-4">
      <div className="h-full bg-primary-600 w-1/3" />
    </div>
  );
};

// Breadcrumb Block Component
const BreadcrumbBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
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
const TableOfContentsBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { title = 'Table of Contents' } = block.content;
  const items = (block.content as any).items || [
    { text: 'Section 1', href: '#' },
    { text: 'Section 2', href: '#' }
  ];
  
  return (
    <div className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl my-8">
      <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
        <ListIcon className="w-5 h-5 text-primary-600" />
        {title}
      </h4>
      <div className="space-y-2">
        {items.map((item: any, i: number) => (
          <div key={i} className="text-gray-600 dark:text-gray-400 hover:text-primary-600 cursor-pointer pl-4 border-l-2 border-transparent hover:border-primary-600">
            {item.text}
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
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="py-6">
      {title && (
        <h3 
          className="text-xl font-bold mb-4 outline-none"
          contentEditable={!isPreview}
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

// Pro Tip Block Component
const ProTipBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { title = 'Pro Tip', content = 'Add your tip here...' } = block.content;
  return (
    <div className="p-8 bg-gradient-to-br from-primary-600 to-indigo-700 rounded-3xl text-white my-8 relative overflow-hidden">
      <Sparkles className="absolute top-4 right-4 w-12 h-12 opacity-20" />
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-6 h-6 text-yellow-300" />
        <span className="text-sm font-bold uppercase tracking-widest">Pro Tip</span>
      </div>
      <h4 className="text-2xl font-bold mb-2">{title}</h4>
      <p className="text-primary-50 leading-relaxed">{content}</p>
    </div>
  );
};


// Hero Block Component
const HeroBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { 
    heading = 'Hero Heading', 
    subheading = 'Subheading text goes here',
    ctaText = 'Get Started',
    ctaUrl = '#',
    backgroundImage = ''
  } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div 
      style={{
        ...styles,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
      }}
      className="relative py-20 px-8 text-center bg-gray-900"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">{heading}</h1>
        <p className="text-xl text-gray-300 mb-8">{subheading}</p>
        <a 
          href={ctaUrl}
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
        >
          {ctaText}
        </a>
      </div>
    </div>
  );
};

// Features Block Component
const FeaturesBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const items = (block as any).items || [
    { id: '1', fields: { icon: '🚀', title: 'Feature 1', description: 'Description for feature 1' } },
    { id: '2', fields: { icon: '💡', title: 'Feature 2', description: 'Description for feature 2' } },
    { id: '3', fields: { icon: '⚡', title: 'Feature 3', description: 'Description for feature 3' } },
  ];
  const layout = (block as any).layout || { columns: 3, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles);
  
  const spacingMap = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-16 px-8">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns} ${spacingMap[layout.spacing] || 'gap-8'} max-w-6xl mx-auto`}>
        {items.map((item: any) => (
          <div key={item.id} className="text-center p-6 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
              {item.fields.icon && (
                <span className="text-2xl">{item.fields.icon}</span>
              )}
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{item.fields.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{item.fields.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Testimonials Block Component
const TestimonialsBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const items = (block as any).items || [
    { id: '1', fields: { quote: 'Amazing product!', author: 'John Doe', role: 'CEO', avatar: '', rating: 5 } },
    { id: '2', fields: { quote: 'Changed my life!', author: 'Jane Smith', role: 'Designer', avatar: '', rating: 5 } },
  ];
  const layout = (block as any).layout || { columns: 2, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles);
  
  const spacingMap = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-16 px-8 bg-gray-50 dark:bg-gray-900">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns} ${spacingMap[layout.spacing] || 'gap-8'} max-w-6xl mx-auto`}>
        {items.map((item: any) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
            {item.fields.rating && (
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < item.fields.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            )}
            <p className="text-gray-700 dark:text-gray-300 italic mb-4">&ldquo;{item.fields.quote}&rdquo;</p>
            <div className="flex items-center gap-3">
              {item.fields.avatar && (
                <img src={item.fields.avatar} alt={item.fields.author} className="w-10 h-10 rounded-full" />
              )}
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{item.fields.author}</p>
                {item.fields.role && (
                  <p className="text-sm text-gray-500">{item.fields.role}</p>
                )}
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
  const items = (block.content as any).items || (block as any).items || [
    { id: '1', title: 'Chapter 1' },
    { id: '2', title: 'Chapter 2' }
  ];
  const [activeTab, setActiveTab] = React.useState(0);
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="my-10">
      <h3 
        className="text-xl font-bold mb-4 outline-none"
        contentEditable={!isPreview}
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      <div className="flex border-b border-gray-100 dark:border-gray-800 mb-6 overflow-x-auto">
        {items.map((item: any, i: number) => (
          <button
            key={item.id || i}
            onClick={() => setActiveTab(i)}
            className={`px-6 py-3 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${activeTab === i ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="p-6 bg-gray-50/50 dark:bg-gray-800/30 rounded-2xl min-h-[100px]">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          {items[activeTab]?.content || `Content for ${items[activeTab]?.title || 'tab'} goes here...`}
        </p>
      </div>
    </div>
  );
};

// Accordion Block Component
const AccordionBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean; onUpdate?: (updates: any) => void }> = ({ block, isPreview, onUpdate }) => {
  const { title = 'Frequently Asked Questions' } = block.content;
  const items = (block.content as any).items || (block as any).items || [
    { id: '1', title: 'What is the recovery period?', content: 'Usually 6 to 8 weeks.' },
    { id: '2', title: 'Can I exercise immediately?', content: 'Consult your doctor first.' }
  ];
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="my-10">
      <h3 
        className="text-2xl font-bold mb-6 outline-none"
        contentEditable={!isPreview}
        onBlur={(e) => onUpdate?.({ title: e.currentTarget.textContent })}
      >
        {title}
      </h3>
      <div className="space-y-3">
        {items.map((item: any, i: number) => (
          <div key={item.id || i} className="border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <span>{item.title}</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === i && (
              <div className="p-5 pt-0 text-gray-600 dark:text-gray-400 border-t border-gray-50 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50">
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
const PricingBlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {

  const items = (block as any).items || [
    { id: '1', fields: { name: 'Basic', price: '$9', period: '/mo', features: ['Feature 1', 'Feature 2'], buttonText: 'Get Started', highlighted: false } },
    { id: '2', fields: { name: 'Pro', price: '$29', period: '/mo', features: ['All Basic', 'Feature 3', 'Feature 4'], buttonText: 'Get Started', highlighted: true } },
    { id: '3', fields: { name: 'Enterprise', price: '$99', period: '/mo', features: ['All Pro', 'Feature 5', 'Feature 6'], buttonText: 'Contact Sales', highlighted: false } },
  ];
  const layout = (block as any).layout || { columns: 3, spacing: 'normal' };
  const styles = convertStylesToCSS(block.styles);
  
  const spacingMap = { tight: 'gap-4', normal: 'gap-8', loose: 'gap-12', none: 'gap-0' };
  
  return (
    <div style={styles} className="py-16 px-8">
      <div className={`grid grid-cols-1 md:grid-cols-${layout.columns} ${spacingMap[layout.spacing] || 'gap-8'} max-w-6xl mx-auto`}>
        {items.map((item: any) => (
          <div
            key={item.id}
            className={`
              p-8 rounded-2xl text-center
              ${item.fields.highlighted 
                ? 'bg-primary-600 text-white scale-105 shadow-xl' 
                : 'bg-white dark:bg-gray-800 shadow-lg'}
            `}
          >
            <h3 className={`text-xl font-bold mb-2 ${item.fields.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              {item.fields.name}
            </h3>
            <div className="mb-6">
              <span className={`text-4xl font-bold ${item.fields.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {item.fields.price}
              </span>
              <span className={item.fields.highlighted ? 'text-primary-100' : 'text-gray-500'}>
                {item.fields.period}
              </span>
            </div>
            <ul className="space-y-3 mb-8">
              {item.fields.features?.map((feature: string, i: number) => (
                <li key={i} className={`flex items-center justify-center gap-2 ${item.fields.highlighted ? 'text-primary-100' : 'text-gray-600 dark:text-gray-400'}`}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`
                w-full py-3 px-6 rounded-lg font-medium transition-colors
                ${item.fields.highlighted 
                  ? 'bg-white text-primary-600 hover:bg-gray-100' 
                  : 'bg-primary-600 text-white hover:bg-primary-700'}
              `}
            >
              {item.fields.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// CTA Block Component
const CTABlock: React.FC<{ block: UnifiedBlock }> = ({ block }) => {
  const { heading = 'Ready to start?', buttonText = 'Sign Up Now', buttonUrl = '#' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  return (
    <div style={styles} className="py-16 px-8 text-center bg-primary-50 dark:bg-primary-900/20">
      <h2 className="text-3xl font-bold mb-6">{heading}</h2>
      <a 
        href={buttonUrl}
        className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
      >
        {buttonText}
      </a>
    </div>
  );
};

// Container Block Component (with children)
const ContainerBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean }> = ({ block, isPreview }) => {
  const styles = convertStylesToCSS(block.styles);
  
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
  block,
  isPreview = false,
  isSelected = false,
  onClick,
  onUpdate,
}) => {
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
        return <ImageBlock block={block} />;
      case 'video':
        return <VideoBlock block={block} />;
      case 'button':
        return <ButtonBlock block={block} />;
      case 'quote':
        return <QuoteBlock block={block} />;
      case 'list':
        return <ListBlock block={block} />;
      case 'divider':
        return <DividerBlock block={block} />;
      case 'spacer':
        return <SpacerBlock block={block} />;
      case 'table':
        return <TableBlock block={block} />;
      case 'code':
        return <CodeBlock block={block} />;
      case 'embed':
        return <EmbedBlock block={block} />;
      case 'author_box':
      case 'author_profile':
        return <AuthorBoxBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'related_posts':
        return <RelatedPostsBlock block={block} />;
      case 'newsletter_signup':
        return <NewsletterSignupBlock block={block} />;
      case 'timeline':
        return <TimelineBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'bento_grid':
        return <BentoGridBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'comparison':
        return <ComparisonBlock block={block} isPreview={isPreview} onUpdate={handleBlockUpdate} />;
      case 'map':
        return <MapBlock block={block} />;
      case 'hero':
        return <HeroBlock block={block} />;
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
        return <FeaturesBlock block={block} />;
      case 'testimonials':
        return <TestimonialsBlock block={block} />;
      case 'pricing':
        return <PricingBlock block={block} />;
      case 'cta':
        return <CTABlock block={block} />;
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
    return <div className="block-renderer">{renderBlock()}</div>;
  }

  return (
    <div
      onClick={handleClick}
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
