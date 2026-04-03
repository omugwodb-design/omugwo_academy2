import React from 'react';
import type { UnifiedBlock, BlockStyles } from '../types/blocks';

interface BlockRendererProps {
  block: UnifiedBlock;
  isPreview?: boolean;
  isSelected?: boolean;
  onClick?: (block: UnifiedBlock) => void;
  onUpdate?: (blockId: string, updates: Partial<UnifiedBlock>) => void;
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
const HeadingBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean }> = ({ block, isPreview }) => {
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
    >
      {text}
    </Tag>
  );
};

// Paragraph Block Component
const ParagraphBlock: React.FC<{ block: UnifiedBlock; isPreview: boolean }> = ({ block, isPreview }) => {
  const { text = 'Start typing...' } = block.content;
  const styles = convertStylesToCSS(block.styles);
  
  if (isPreview) {
    return <p style={styles} className="leading-relaxed">{text}</p>;
  }
  
  return (
    <p 
      style={styles} 
      className="leading-relaxed outline-none focus:ring-2 focus:ring-primary-500 rounded px-1 -mx-1"
      contentEditable
      suppressContentEditableWarning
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
    switch (block.type) {
      case 'heading':
        return <HeadingBlock block={block} isPreview={isPreview} />;
      case 'paragraph':
        return <ParagraphBlock block={block} isPreview={isPreview} />;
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
      case 'hero':
        return <HeroBlock block={block} />;
      case 'features':
        return <FeaturesBlock block={block} />;
      case 'testimonials':
        return <TestimonialsBlock block={block} />;
      case 'pricing':
        return <PricingBlock block={block} />;
      case 'cta':
        return <CTABlock block={block} />;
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
