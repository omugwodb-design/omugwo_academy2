import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { 
  UnifiedBlock, 
  ContentItem, 
  BuilderMode, 
  ContentType,
  BuilderSettings,
  BuilderConstraints,
  ContentTemplate,
  UnifiedBlockType
} from '../types/blocks';
import { createBlock } from '../types/blockRegistry';
import { supabase } from '../../../lib/supabase';
import { useAuthStore } from '../../../stores/authStore';
import { extractContentFromBlocks, mapContentToBlocks } from '../utils/contentMapper';


// Generate UUID compatible with all browsers
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// History entry for undo/redo
interface HistoryEntry {
  blocks: UnifiedBlock[];
  timestamp: number;
}

// Builder Store State
interface BuilderState {
  // Content
  contentId: string | null;
  contentType: ContentType;
  mode: BuilderMode;
  title: string;
  slug: string;
  description: string;
  blocks: UnifiedBlock[];
  globalStyles: Record<string, any>;
  status: 'draft' | 'published' | 'archived';
  publishedAt: string | null;
  featuredImage: string;
  category: string;
  tags: string[];
  isFeatured: boolean;
  isSaving: boolean;
  isLoading: boolean;
  error: string | null;
  
  // UI State
  selectedBlockId: string | null;
  hoveredBlockId: string | null;
  expandedBlockIds: string[];
  isPreviewMode: boolean;
  previewDevice: 'desktop' | 'tablet' | 'mobile';
  activeTab: 'content' | 'styles' | 'settings' | 'seo';
  showTemplates: boolean;
  showBlockMenu: boolean;
  showPostSettings: boolean;
  sidebarCollapsed: boolean;
  
  // Settings
  settings: BuilderSettings;
  constraints: BuilderConstraints;
  
  // History for undo/redo
  history: HistoryEntry[];
  historyIndex: number;
  maxHistorySize: number;
  
  // Templates
  templates: ContentTemplate[];
  
  // Loading States
  lastSavedAt: string | null;
  hasUnsavedChanges: boolean;
}

// Builder Store Actions
interface BuilderActions {
  // Content Actions
  setContent: (content: Partial<BuilderState>) => void;
  setTitle: (title: string) => void;
  setSlug: (slug: string) => void;
  setDescription: (description: string) => void;
  setStatus: (status: BuilderState['status']) => void;
  setMode: (mode: BuilderMode) => void;
  setFeaturedImage: (url: string) => void;
  setCategory: (category: string) => void;
  setTags: (tags: string[]) => void;
  setIsFeatured: (isFeatured: boolean) => void;
  togglePostSettings: () => void;
  
  // Block Actions
  addBlock: (type: UnifiedBlockType, index?: number, parentId?: string) => void;
  updateBlock: (blockId: string, updates: Partial<UnifiedBlock>) => void;
  updateBlockContent: (blockId: string, content: Record<string, any>) => void;
  updateBlockStyles: (blockId: string, styles: Record<string, any>) => void;
  moveBlock: (blockId: string, newIndex: number) => void;
  moveBlockToParent: (blockId: string, newParentId: string | null, newIndex?: number) => void;
  duplicateBlock: (blockId: string) => void;
  deleteBlock: (blockId: string) => void;
  reorderBlocks: (blockIds: string[]) => void;
  
  // Multi-item Block Actions
  addBlockItem: (blockId: string, itemData?: Record<string, any>) => void;
  updateBlockItem: (blockId: string, itemId: string, updates: Record<string, any>) => void;
  deleteBlockItem: (blockId: string, itemId: string) => void;
  reorderBlockItems: (blockId: string, itemIds: string[]) => void;
  
  // Selection Actions
  selectBlock: (blockId: string | null) => void;
  hoverBlock: (blockId: string | null) => void;
  toggleBlockExpanded: (blockId: string) => void;
  expandAllBlocks: () => void;
  collapseAllBlocks: () => void;
  
  // Template Actions
  applyTemplate: (template: ContentTemplate) => void;
  insertTemplate: (template: ContentTemplate, index?: number) => void;
  setTemplates: (templates: ContentTemplate[]) => void;
  
  // UI Actions
  setPreviewMode: (isPreview: boolean) => void;
  setPreviewDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;
  setActiveTab: (tab: 'content' | 'styles' | 'settings' | 'seo') => void;
  toggleTemplates: () => void;
  toggleBlockMenu: () => void;
  toggleSidebar: () => void;
  
  // Settings Actions
  updateSettings: (settings: Partial<BuilderSettings>) => void;
  updateConstraints: (constraints: Partial<BuilderConstraints>) => void;
  
  // History Actions
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  clearHistory: () => void;
  
  // Data Persistence
  saveContent: () => Promise<void>;
  publishContent: () => Promise<void>;
  loadContent: (contentId: string) => Promise<void>;
  markAsSaved: () => void;
  markAsUnsaved: () => void;
  
  // Global Styles
  updateGlobalStyles: (styles: Record<string, any>) => void;
  
  // Utilities
  getBlockById: (blockId: string) => UnifiedBlock | undefined;
  getBlockIndex: (blockId: string) => number;
  getParentBlock: (blockId: string) => UnifiedBlock | undefined;
  getBlockPath: (blockId: string) => string[];
  generateSlug: (title: string) => string;
}

// Default block content by type
const getDefaultBlockContent = (type: UnifiedBlockType): Record<string, any> => {
  const defaults: Record<string, any> = {
    heading: { text: 'Heading', level: 2 },
    paragraph: { text: 'Start typing your content here...' },
    image: { url: '', alt: '', caption: '' },
    video: { url: '', provider: 'youtube', caption: '' },
    button: { text: 'Click Here', url: '#', style: 'primary', target: '_self' },
    quote: { text: 'Add your quote here...', author: '' },
    list: { items: ['Item 1', 'Item 2', 'Item 3'], style: 'bullet' },
    divider: {},
    spacer: { height: '40px' },
    hero: { 
      heading: 'Hero Heading', 
      subheading: 'Subheading text goes here', 
      ctaText: 'Get Started',
      ctaUrl: '#',
      backgroundImage: '' 
    },
    features: { items: [{ title: 'Feature 1', description: 'Description here' }] },
    testimonials: { items: [{ quote: 'Great product!', author: 'John Doe' }] },
    pricing: { items: [{ name: 'Basic', price: '$10', features: ['Feature 1'] }] },
    cta: { heading: 'Ready to start?', buttonText: 'Sign Up Now', buttonUrl: '#' },
    lead_form: { heading: 'Sign Up', fields: [{ type: 'email', label: 'Email', required: true }] },
    countdown: { target: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), style: 'full' },
    quiz: { question: 'Your question here?', options: ['Option A', 'Option B', 'Option C'], correctAnswer: 0 },
    tabs: { tabs: [{ label: 'Tab 1', content: [] }, { label: 'Tab 2', content: [] }] },
    accordion: { items: [{ title: 'Section 1', content: [] }] },
  };
  
  return defaults[type] || {};
};

// Default styles by type
const getDefaultBlockStyles = (type: UnifiedBlockType): Record<string, any> => {
  const defaults: Record<string, any> = {
    heading: { textAlign: 'left' },
    paragraph: { textAlign: 'left' },
    image: { width: 'full', borderRadius: '8px' },
    button: { align: 'left', size: 'medium' },
    hero: { minHeight: '500px', textAlign: 'center' },
    features: { columns: 3, spacing: 'normal' },
    testimonials: { columns: 2, spacing: 'normal' },
    pricing: { columns: 3, spacing: 'normal' },
    cta: { padding: '60px', textAlign: 'center' },
    divider: { margin: '40px 0' },
  };
  
  return defaults[type] || {};
};

// Create the store
export const useBuilderStore = create<BuilderState & BuilderActions>()(
  immer((set, get) => ({
    // Initial State
    contentId: null,
    contentType: 'page',
    mode: 'website',
    title: '',
    slug: '',
    description: '',
    blocks: [],
    globalStyles: {},
    status: 'draft',
    publishedAt: null,
    featuredImage: '',
    category: '',
    tags: [],
    isFeatured: false,
    
    selectedBlockId: null,
    hoveredBlockId: null,
    expandedBlockIds: [],
    isPreviewMode: false,
    previewDevice: 'desktop',
    activeTab: 'content',
    showTemplates: true,
    showBlockMenu: true,
    showPostSettings: false,
    sidebarCollapsed: false,
    
    settings: {
      autosaveInterval: 30000,
      showGrid: false,
      snapToGrid: true,
      gridSize: 8,
      previewDevice: 'desktop',
      darkMode: false,
      sidebarCollapsed: false,
    },
    
    constraints: {
      maxBlocks: undefined,
      enableNestedBlocks: true,
      enableAnimations: true,
      enableCustomCode: false,
      enableMediaUpload: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB
    },
    
    history: [],
    historyIndex: -1,
    maxHistorySize: 50,
    
    templates: [],
    
    isLoading: false,
    isSaving: false,
    lastSavedAt: null,
    hasUnsavedChanges: false,

    // Actions
    setContent: (content) => set((state) => {
      Object.assign(state, content);
      state.hasUnsavedChanges = true;
    }),

    setTitle: (title) => set((state) => {
      state.title = title;
      state.slug = get().generateSlug(title);
      state.hasUnsavedChanges = true;
    }),

    setSlug: (slug) => set((state) => {
      state.slug = slug;
      state.hasUnsavedChanges = true;
    }),

    setDescription: (description) => set((state) => {
      state.description = description;
      state.hasUnsavedChanges = true;
    }),

    setStatus: (status) => set((state) => {
      state.status = status;
      state.hasUnsavedChanges = true;
    }),

    setMode: (mode) => set((state) => {
      state.mode = mode;
    }),
    
    setFeaturedImage: (url) => set((state) => {
      state.featuredImage = url;
      state.hasUnsavedChanges = true;
    }),

    setCategory: (category) => set((state) => {
      state.category = category;
      state.hasUnsavedChanges = true;
    }),

    setTags: (tags) => set((state) => {
      state.tags = tags;
      state.hasUnsavedChanges = true;
    }),

    setIsFeatured: (isFeatured) => set((state) => {
      state.isFeatured = isFeatured;
      state.hasUnsavedChanges = true;
    }),

    togglePostSettings: () => set((state) => {
      state.showPostSettings = !state.showPostSettings;
    }),

    addBlock: (type, index, parentId) => set((state) => {
      const newBlock = createBlock(type);

      if (parentId) {
        // Add as child block
        const parent = findBlockRecursive(state.blocks, parentId);
        if (parent && parent.children) {
          const insertIndex = index !== undefined ? index : parent.children.length;
          parent.children.splice(insertIndex, 0, newBlock);
        }
      } else {
        // Add to root level
        const insertIndex = index !== undefined ? index : state.blocks.length;
        state.blocks.splice(insertIndex, 0, newBlock);
      }

      state.selectedBlockId = newBlock.id;
      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    updateBlock: (blockId, updates) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block) {
        Object.assign(block, updates);
        block.meta = { ...block.meta, updatedAt: new Date().toISOString() };
        state.hasUnsavedChanges = true;
      }
    }),

    updateBlockContent: (blockId, content) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block) {
        block.content = { ...block.content, ...content };
        state.hasUnsavedChanges = true;
      }
    }),

    updateBlockStyles: (blockId, styles) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block) {
        block.styles = { ...block.styles, ...styles };
        state.hasUnsavedChanges = true;
      }
    }),

    moveBlock: (blockId, newIndex) => set((state) => {
      const currentIndex = state.blocks.findIndex(b => b.id === blockId);
      if (currentIndex !== -1) {
        const [block] = state.blocks.splice(currentIndex, 1);
        state.blocks.splice(newIndex, 0, block);
        state.hasUnsavedChanges = true;
        get().saveToHistory();
      }
    }),

    moveBlockToParent: (blockId, newParentId, newIndex) => set((state) => {
      // Remove from current location
      let block: UnifiedBlock | undefined;
      const removeFromParent = (blocks: UnifiedBlock[]): boolean => {
        const index = blocks.findIndex(b => b.id === blockId);
        if (index !== -1) {
          [block] = blocks.splice(index, 1);
          return true;
        }
        for (const b of blocks) {
          if (b.children && removeFromParent(b.children)) return true;
        }
        return false;
      };
      removeFromParent(state.blocks);

      if (!block) return;

      // Add to new location
      if (newParentId) {
        const parent = findBlockRecursive(state.blocks, newParentId);
        if (parent && parent.children) {
          const insertIndex = newIndex !== undefined ? newIndex : parent.children.length;
          parent.children.splice(insertIndex, 0, block);
        }
      } else {
        const insertIndex = newIndex !== undefined ? newIndex : state.blocks.length;
        state.blocks.splice(insertIndex, 0, block);
      }

      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    duplicateBlock: (blockId) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block) {
        const duplicated = JSON.parse(JSON.stringify(block));
        duplicated.id = generateId();
        duplicated.meta = { ...duplicated.meta, createdAt: new Date().toISOString() };
        
        // Regenerate IDs for all nested blocks
        const regenerateIds = (b: UnifiedBlock) => {
          b.id = generateId();
          if (b.children) {
            b.children.forEach(regenerateIds);
          }
        };
        regenerateIds(duplicated);

        const index = state.blocks.findIndex(b => b.id === blockId);
        state.blocks.splice(index + 1, 0, duplicated);
        state.hasUnsavedChanges = true;
        get().saveToHistory();
      }
    }),

    deleteBlock: (blockId) => set((state) => {
      const deleteRecursive = (blocks: UnifiedBlock[]): boolean => {
        const index = blocks.findIndex(b => b.id === blockId);
        if (index !== -1) {
          blocks.splice(index, 1);
          return true;
        }
        for (const b of blocks) {
          if (b.children && deleteRecursive(b.children)) return true;
        }
        return false;
      };
      deleteRecursive(state.blocks);

      if (state.selectedBlockId === blockId) {
        state.selectedBlockId = null;
      }
      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    reorderBlocks: (blockIds) => set((state) => {
      const newOrder: UnifiedBlock[] = [];
      blockIds.forEach(id => {
        const block = findBlockRecursive(state.blocks, id);
        if (block) newOrder.push(block);
      });
      state.blocks = newOrder;
      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    addBlockItem: (blockId, itemData) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block && 'items' in block) {
        const multiBlock = block as any;
        multiBlock.items = multiBlock.items || [];
        multiBlock.items.push({
          id: generateId(),
          order: multiBlock.items.length,
          fields: itemData || {},
        });
        state.hasUnsavedChanges = true;
      }
    }),

    updateBlockItem: (blockId, itemId, updates) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block && 'items' in block) {
        const multiBlock = block as any;
        const item = multiBlock.items?.find((i: any) => i.id === itemId);
        if (item) {
          item.fields = { ...item.fields, ...updates };
          state.hasUnsavedChanges = true;
        }
      }
    }),

    deleteBlockItem: (blockId, itemId) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block && 'items' in block) {
        const multiBlock = block as any;
        multiBlock.items = multiBlock.items?.filter((i: any) => i.id !== itemId) || [];
        state.hasUnsavedChanges = true;
      }
    }),

    reorderBlockItems: (blockId, itemIds) => set((state) => {
      const block = findBlockRecursive(state.blocks, blockId);
      if (block && 'items' in block) {
        const multiBlock = block as any;
        const items = multiBlock.items || [];
        const newOrder: any[] = [];
        itemIds.forEach((id, index) => {
          const item = items.find((i: any) => i.id === id);
          if (item) {
            item.order = index;
            newOrder.push(item);
          }
        });
        multiBlock.items = newOrder;
        state.hasUnsavedChanges = true;
      }
    }),

    selectBlock: (blockId) => set((state) => {
      state.selectedBlockId = blockId;
    }),

    hoverBlock: (blockId) => set((state) => {
      state.hoveredBlockId = blockId;
    }),

    toggleBlockExpanded: (blockId) => set((state) => {
      const index = state.expandedBlockIds.indexOf(blockId);
      if (index === -1) {
        state.expandedBlockIds.push(blockId);
      } else {
        state.expandedBlockIds.splice(index, 1);
      }
    }),

    expandAllBlocks: () => set((state) => {
      const collectIds = (blocks: UnifiedBlock[]): string[] => {
        return blocks.flatMap(b => [b.id, ...(b.children ? collectIds(b.children) : [])]);
      };
      state.expandedBlockIds = collectIds(state.blocks);
    }),

    collapseAllBlocks: () => set((state) => {
      state.expandedBlockIds = [];
    }),

    applyTemplate: (template) => set((state) => {
      // 1. Extract content from the current blocks before wiping them
      const extractedContent = state.blocks.length > 0
        ? extractContentFromBlocks(state.blocks)
        : null;

      // 2. Deep-clone template blocks with fresh IDs
      const newBlocks = template.blocks.map(b => ({
        ...JSON.parse(JSON.stringify(b)),
        id: generateId(),
      }));

      // 3. If there was existing content, map it onto the new template
      state.blocks = extractedContent && extractedContent.headings.length > 0
        ? mapContentToBlocks(extractedContent, newBlocks)
        : newBlocks;

      state.globalStyles = template.globalStyles || {};
      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    
    insertTemplate: (template, index) => set((state) => {
      const newBlocks = template.blocks.map(b => ({
        ...JSON.parse(JSON.stringify(b)),
        id: generateId(),
      }));
      
      const insertIndex = index !== undefined ? index : state.blocks.length;
      state.blocks.splice(insertIndex, 0, ...newBlocks);
      
      if (template.globalStyles) {
        state.globalStyles = { ...state.globalStyles, ...template.globalStyles };
      }
      
      state.hasUnsavedChanges = true;
      get().saveToHistory();
    }),

    setTemplates: (templates) => set((state) => {
      state.templates = templates;
    }),

    setPreviewMode: (isPreview) => set((state) => {
      state.isPreviewMode = isPreview;
    }),

    setPreviewDevice: (device) => set((state) => {
      state.previewDevice = device;
    }),

    setActiveTab: (tab) => set((state) => {
      state.activeTab = tab;
    }),

    toggleTemplates: () => set((state) => {
      state.showTemplates = !state.showTemplates;
    }),

    toggleBlockMenu: () => set((state) => {
      state.showBlockMenu = !state.showBlockMenu;
    }),

    toggleSidebar: () => set((state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    }),

    updateSettings: (settings) => set((state) => {
      state.settings = { ...state.settings, ...settings };
    }),

    updateConstraints: (constraints) => set((state) => {
      state.constraints = { ...state.constraints, ...constraints };
    }),

    undo: () => set((state) => {
      if (state.historyIndex > 0) {
        state.historyIndex--;
        const entry = state.history[state.historyIndex];
        state.blocks = JSON.parse(JSON.stringify(entry.blocks));
        state.hasUnsavedChanges = true;
      }
    }),

    redo: () => set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++;
        const entry = state.history[state.historyIndex];
        state.blocks = JSON.parse(JSON.stringify(entry.blocks));
        state.hasUnsavedChanges = true;
      }
    }),

    saveToHistory: () => set((state) => {
      // Remove future history if we're not at the end
      if (state.historyIndex < state.history.length - 1) {
        state.history = state.history.slice(0, state.historyIndex + 1);
      }

      // Add new entry
      state.history.push({
        blocks: JSON.parse(JSON.stringify(state.blocks)),
        timestamp: Date.now(),
      });

      // Trim history if too large
      if (state.history.length > state.maxHistorySize) {
        state.history = state.history.slice(-state.maxHistorySize);
        state.historyIndex = state.history.length - 1;
      } else {
        state.historyIndex++;
      }
    }),

    clearHistory: () => set((state) => {
      state.history = [];
      state.historyIndex = -1;
    }),

    saveContent: async () => {
      const state = get();
      set((s) => { s.isSaving = true; });
      
      try {
        const table = state.contentType === 'post' ? 'blog_posts' : 
                      state.contentType === 'page' ? 'site_pages' : null;
        
        if (!table) throw new Error(`Unsupported content type: ${state.contentType}`);

        const authUser = useAuthStore.getState().user;
        
        const saveData: any = {
          title: state.title,
          slug: state.slug || state.generateSlug(state.title),
          content: { blocks: state.blocks },
          status: state.status,
          image: state.featuredImage,
          category_id: state.category || null,
          tags: state.tags,
          is_featured: state.isFeatured,
          updated_at: new Date().toISOString(),
        };

        if (state.status === 'published' && !state.publishedAt) {
          saveData.published_at = new Date().toISOString();
        }

        if (!state.contentId && authUser) {
          saveData.author_id = authUser.id;
        }

        if (state.description) {
          if (state.contentType === 'post') saveData.excerpt = state.description;
          else if (state.contentType === 'page') saveData.description = state.description;
        }

        // Add ID if it exists and we're updating
        if (state.contentId) {
          saveData.id = state.contentId;
        }

        const { data, error } = await supabase
          .from(table)
          .upsert(saveData)
          .select()
          .single();

        if (error) throw error;
        
        set((s) => {
          if (data) {
            if (!s.contentId) s.contentId = data.id;
            if (data.published_at) s.publishedAt = data.published_at;
          }
          s.isSaving = false;
          s.lastSavedAt = new Date().toISOString();
          s.hasUnsavedChanges = false;
        });
      } catch (error) {
        console.error('Save failed:', error);
        set((s) => { s.isSaving = false; });
        throw error;
      }
    },

    publishContent: async () => {
      set((s) => { s.status = 'published'; });
      await get().saveContent();
    },

    loadContent: async (contentId) => {
      set((s) => { s.isLoading = true; });
      const state = get();
      
      try {
        const table = state.contentType === 'post' ? 'blog_posts' : 
                      state.contentType === 'page' ? 'site_pages' : null;
        
        if (!table) throw new Error(`Unsupported content type: ${state.contentType}`);

        const { data, error } = await supabase
          .from(table)
          .select('*')
          .eq('id', contentId)
          .single();

        if (error) throw error;
        
        if (data) {
          set((s) => {
            s.contentId = data.id;
            s.title = data.title || '';
            s.slug = data.slug || '';
            s.description = data.excerpt || data.description || '';
            s.blocks = data.content?.blocks || [];
            s.status = data.status || 'draft';
            s.publishedAt = data.published_at || null;
            s.featuredImage = data.image || '';
            s.category = data.category_id || '';
            s.tags = data.tags || [];
            s.isFeatured = data.is_featured || false;
            s.isLoading = false;
            s.hasUnsavedChanges = false;
          });
          // Initialize history after loading
          get().saveToHistory();
        }
      } catch (error) {
        console.error('Load failed:', error);
        set((s) => { s.isLoading = false; });
        throw error;
      }
    },

    markAsSaved: () => set((state) => {
      state.hasUnsavedChanges = false;
      state.lastSavedAt = new Date().toISOString();
    }),

    markAsUnsaved: () => set((state) => {
      state.hasUnsavedChanges = true;
    }),

    updateGlobalStyles: (styles) => set((state) => {
      state.globalStyles = { ...state.globalStyles, ...styles };
      state.hasUnsavedChanges = true;
    }),

    getBlockById: (blockId) => {
      return findBlockRecursive(get().blocks, blockId);
    },

    getBlockIndex: (blockId) => {
      return get().blocks.findIndex(b => b.id === blockId);
    },

    getParentBlock: (blockId) => {
      const findParent = (blocks: UnifiedBlock[], parent: UnifiedBlock | null): UnifiedBlock | undefined => {
        for (const block of blocks) {
          if (block.id === blockId) return parent || undefined;
          if (block.children) {
            const found = findParent(block.children, block);
            if (found) return found;
          }
        }
        return undefined;
      };
      return findParent(get().blocks, null);
    },

    getBlockPath: (blockId) => {
      const path: string[] = [];
      const findPath = (blocks: UnifiedBlock[]): boolean => {
        for (const block of blocks) {
          if (block.id === blockId) {
            path.push(block.id);
            return true;
          }
          if (block.children) {
            path.push(block.id);
            if (findPath(block.children)) return true;
            path.pop();
          }
        }
        return false;
      };
      findPath(get().blocks);
      return path;
    },

    generateSlug: (title) => {
      return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    },
  }))
);

// Helper function to find a block recursively
function findBlockRecursive(blocks: UnifiedBlock[], blockId: string): UnifiedBlock | undefined {
  for (const block of blocks) {
    if (block.id === blockId) return block;
    if (block.children) {
      const found = findBlockRecursive(block.children, blockId);
      if (found) return found;
    }
  }
  return undefined;
}

// Export utility hooks
export const useBuilder = () => {
  const store = useBuilderStore();
  return {
    ...store,
    canUndo: store.historyIndex > 0,
    canRedo: store.historyIndex < store.history.length - 1,
    selectedBlock: store.selectedBlockId ? store.getBlockById(store.selectedBlockId) : null,
    hoveredBlock: store.hoveredBlockId ? store.getBlockById(store.hoveredBlockId) : null,
  };
};
