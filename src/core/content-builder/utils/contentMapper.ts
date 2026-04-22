import type { UnifiedBlock, UnifiedBlockType } from '../types/blocks';

/**
 * Utility for mapping content between different block types and templates.
 * This ensures user data is preserved when designs change.
 */

export interface ExtractedContent {
  headings: string[];
  texts: string[];
  images: string[];
  buttons: { text: string; url: string }[];
  price?: string;
  originalPrice?: string;
  items: any[]; // For multi-item blocks like accordions, features, etc.
}

/**
 * Extracts semantic content from a list of blocks.
 */
export const extractContentFromBlocks = (blocks: UnifiedBlock[]): ExtractedContent => {
  const content: ExtractedContent = {
    headings: [],
    texts: [],
    images: [],
    buttons: [],
    items: [],
  };

  const traverse = (blockList: UnifiedBlock[]) => {
    blockList.forEach(block => {
      const c = block.content;
      
      // Extract headings
      if (c.title) content.headings.push(c.title);
      if (c.heading) content.headings.push(c.heading);
      if (c.text && (block.type === 'heading' || block.type === 'hero')) content.headings.push(c.text);

      // Extract texts
      if (c.subtitle) content.texts.push(c.subtitle);
      if (c.subheading) content.texts.push(c.subheading);
      if (c.description) content.texts.push(c.description);
      if (c.bio) content.texts.push(c.bio);
      if (c.text && block.type === 'paragraph') content.texts.push(c.text);

      // Extract images
      if (c.image) content.images.push(c.image);
      if (c.url && (block.type === 'image' || block.type === 'video')) content.images.push(c.url);
      if (c.avatar) content.images.push(c.avatar);
      if (c.cover_image_url) content.images.push(c.cover_image_url);

      // Extract buttons
      if (c.buttonText || c.ctaText) {
        content.buttons.push({
          text: c.buttonText || c.ctaText || 'Click Here',
          url: c.buttonUrl || c.url || c.link || '#'
        });
      }

      // Extract pricing
      if (c.price) content.price = c.price;
      if (c.originalPrice) content.originalPrice = c.originalPrice;

      // Extract items (multi-item blocks)
      const possibleItems = c.items || c.features || c.events || c.plans || c.steps || c.testimonials;
      if (Array.isArray(possibleItems) && possibleItems.length > 0) {
        // If we haven't found items yet, or these look more "substantial" (e.g. curriculum modules)
        if (content.items.length < possibleItems.length) {
          content.items = possibleItems;
        }
      }

      // Recurse into children/columns
      if (block.children) traverse(block.children);
      if (c.columns && Array.isArray(c.columns)) {
        c.columns.forEach((col: any) => {
          if (col.blocks) traverse(col.blocks);
        });
      }
    });
  };

  traverse(blocks);
  return content;
};

/**
 * Maps extracted content onto a new set of blocks.
 */
export const mapContentToBlocks = (data: ExtractedContent, newBlocks: UnifiedBlock[]): UnifiedBlock[] => {
  let headingIdx = 0;
  let textIdx = 0;
  let imageIdx = 0;
  let buttonIdx = 0;

  const mapBlock = (block: UnifiedBlock): UnifiedBlock => {
    const updatedBlock = { ...block, content: { ...block.content } };
    const type = block.type;

    // Map headings
    if (type === 'heading' || type === 'hero' || type === 'section-header') {
      if (data.headings[headingIdx]) {
        if (updatedBlock.content.title !== undefined) updatedBlock.content.title = data.headings[headingIdx];
        if (updatedBlock.content.heading !== undefined) updatedBlock.content.heading = data.headings[headingIdx];
        if (updatedBlock.content.text !== undefined && type === 'heading') updatedBlock.content.text = data.headings[headingIdx];
        headingIdx++;
      }
    }

    // Map subheadings/paragraphs
    if (type === 'paragraph' || type === 'hero' || type === 'feature') {
      if (data.texts[textIdx]) {
        if (updatedBlock.content.subtitle !== undefined) updatedBlock.content.subtitle = data.texts[textIdx];
        if (updatedBlock.content.subheading !== undefined) updatedBlock.content.subheading = data.texts[textIdx];
        if (updatedBlock.content.description !== undefined) updatedBlock.content.description = data.texts[textIdx];
        if (updatedBlock.content.text !== undefined && type === 'paragraph') updatedBlock.content.text = data.texts[textIdx];
        textIdx++;
      }
    }

    // Map images
    if (type === 'image' || type === 'hero' || type === 'video') {
      if (data.images[imageIdx]) {
        if (updatedBlock.content.image !== undefined) updatedBlock.content.image = data.images[imageIdx];
        if (updatedBlock.content.url !== undefined) updatedBlock.content.url = data.images[imageIdx];
        imageIdx++;
      }
    }

    // Map buttons
    if (type === 'button' || type === 'hero' || type === 'cta') {
      if (data.buttons[buttonIdx]) {
        if (updatedBlock.content.buttonText !== undefined) updatedBlock.content.buttonText = data.buttons[buttonIdx].text;
        if (updatedBlock.content.ctaText !== undefined) updatedBlock.content.ctaText = data.buttons[buttonIdx].text;
        if (updatedBlock.content.url !== undefined) updatedBlock.content.url = data.buttons[buttonIdx].url;
        buttonIdx++;
      }
    }

    // Map items (multi-item blocks)
    const itemKeys = ['items', 'features', 'events', 'plans', 'steps', 'testimonials', 'accordionItems'];
    for (const key of itemKeys) {
      if (updatedBlock.content[key] !== undefined && data.items.length > 0) {
        // We try to normalize items based on the target block's expected item structure
        // This is a bit heuristic but covers the common cases
        updatedBlock.content[key] = data.items.map((oldItem, idx) => {
          const newItem = { ...(updatedBlock.content[key][idx] || updatedBlock.content[key][0] || {}) };
          
          // Try to map fields correctly
          const oldTitle = oldItem.title || oldItem.name || oldItem.date || (typeof oldItem === 'string' ? oldItem : '');
          const oldDesc = oldItem.description || oldItem.bio || oldItem.text || '';
          
          if (newItem.title !== undefined) newItem.title = oldTitle;
          if (newItem.name !== undefined) newItem.name = oldTitle;
          if (newItem.date !== undefined && oldItem.date) newItem.date = oldItem.date;
          
          if (newItem.description !== undefined) newItem.description = oldDesc;
          if (newItem.text !== undefined) newItem.text = oldDesc;
          if (newItem.bio !== undefined) newItem.bio = oldDesc;

          // Special case for curriculum: lessons
          if (newItem.lessons !== undefined && oldItem.lessons) newItem.lessons = oldItem.lessons;
          
          return newItem;
        });
      };
    }

    // Recursive mapping for children
    if (updatedBlock.children) {
      updatedBlock.children = updatedBlock.children.map(mapBlock);
    }
    if (updatedBlock.content.columns && Array.isArray(updatedBlock.content.columns)) {
      updatedBlock.content.columns = updatedBlock.content.columns.map((col: any) => ({
        ...col,
        blocks: col.blocks ? col.blocks.map(mapBlock) : []
      }));
    }

    return updatedBlock;
  };

  return newBlocks.map(mapBlock);
};

/**
 * Standardizes a block conversion (e.g. Heading -> Paragraph).
 */
export const convertBlockType = (oldBlock: UnifiedBlock, newType: UnifiedBlockType, defaultContent: any): UnifiedBlock => {
  const content = { ...defaultContent };
  const old = oldBlock.content;

  // Preserve core content if keys match or are semantically related
  if (old.text || old.title || old.heading) {
    const textValue = old.text || old.title || old.heading;
    if (content.text !== undefined) content.text = textValue;
    if (content.title !== undefined) content.title = textValue;
    if (content.heading !== undefined) content.heading = textValue;
  }

  if (old.image || old.url || old.avatar) {
    const imgValue = old.image || old.url || old.avatar;
    if (content.image !== undefined) content.image = imgValue;
    if (content.url !== undefined) content.url = imgValue;
  }

  // Preserve items if both blocks are multi-item
  const oldItems = old.items || old.features || old.events || old.plans || old.steps;
  const newItemsKey = Object.keys(content).find(k => ['items', 'features', 'events', 'plans', 'steps'].includes(k));
  
  if (oldItems && newItemsKey) {
    content[newItemsKey] = oldItems;
  }

  return {
    ...oldBlock,
    type: newType,
    content: { ...content }
  };
};
