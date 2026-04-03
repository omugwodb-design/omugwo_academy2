import React, { createContext, useContext, useCallback, useMemo } from 'react';
import type { 
  BuilderMode, 
  ContentType, 
  BuilderContext as BuilderContextType,
  UnifiedBlockType,
  BuilderSettings,
  BuilderConstraints,
  ContentTemplate
} from './types/blocks';
import { BLOCKS_BY_MODE } from './types/blocks';

// Context type definition
interface BuilderContextValue extends BuilderContextType {
  // Actions
  setMode: (mode: BuilderMode) => void;
  setContentType: (type: ContentType) => void;
  updateSettings: (settings: Partial<BuilderSettings>) => void;
  updateConstraints: (constraints: Partial<BuilderConstraints>) => void;
  addTemplate: (template: ContentTemplate) => void;
  removeTemplate: (templateId: string) => void;
  
  // Computed
  availableBlocks: UnifiedBlockType[];
  templatesByCategory: Record<string, ContentTemplate[]>;
  isBlockAvailable: (blockType: UnifiedBlockType) => boolean;
}

// Create context
const BuilderContext = createContext<BuilderContextValue | null>(null);

// Context provider props
interface BuilderProviderProps {
  children: React.ReactNode;
  initialMode?: BuilderMode;
  initialContentType?: ContentType;
  initialSettings?: Partial<BuilderSettings>;
  initialConstraints?: Partial<BuilderConstraints>;
  initialTemplates?: ContentTemplate[];
}

// Provider component
export const BuilderProvider: React.FC<BuilderProviderProps> = ({
  children,
  initialMode = 'website',
  initialContentType = 'page',
  initialSettings = {},
  initialConstraints = {},
  initialTemplates = [],
}) => {
  // State
  const [mode, setModeState] = React.useState<BuilderMode>(initialMode);
  const [contentType, setContentTypeState] = React.useState<ContentType>(initialContentType);
  const [settings, setSettings] = React.useState<BuilderSettings>({
    autosaveInterval: 30000,
    showGrid: false,
    snapToGrid: true,
    gridSize: 8,
    previewDevice: 'desktop',
    darkMode: false,
    sidebarCollapsed: false,
    ...initialSettings,
  });
  const [constraints, setConstraints] = React.useState<BuilderConstraints>({
    maxBlocks: undefined,
    allowedBlockTypes: undefined,
    requiredBlocks: undefined,
    enableNestedBlocks: true,
    enableAnimations: true,
    enableCustomCode: false,
    enableMediaUpload: true,
    maxFileSize: 10 * 1024 * 1024,
    allowedFileTypes: ['image/*', 'video/*', 'audio/*', 'application/pdf'],
    ...initialConstraints,
  });
  const [templates, setTemplates] = React.useState<ContentTemplate[]>(initialTemplates);

  // Actions
  const setMode = useCallback((newMode: BuilderMode) => {
    setModeState(newMode);
  }, []);

  const setContentType = useCallback((newType: ContentType) => {
    setContentTypeState(newType);
  }, []);

  const updateSettings = useCallback((newSettings: Partial<BuilderSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const updateConstraints = useCallback((newConstraints: Partial<BuilderConstraints>) => {
    setConstraints(prev => ({ ...prev, ...newConstraints }));
  }, []);

  const addTemplate = useCallback((template: ContentTemplate) => {
    setTemplates(prev => [...prev, template]);
  }, []);

  const removeTemplate = useCallback((templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  }, []);

  // Computed values
  const availableBlocks = useMemo(() => {
    return BLOCKS_BY_MODE[mode] || [];
  }, [mode]);

  const templatesByCategory = useMemo(() => {
    const grouped: Record<string, ContentTemplate[]> = {};
    templates.forEach(template => {
      const category = template.category || 'uncategorized';
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(template);
    });
    return grouped;
  }, [templates]);

  const isBlockAvailable = useCallback((blockType: UnifiedBlockType) => {
    return availableBlocks.includes(blockType);
  }, [availableBlocks]);

  // Context value
  const value: BuilderContextValue = useMemo(() => ({
    mode,
    contentType,
    allowedBlocks: availableBlocks,
    templates,
    constraints,
    settings,
    setMode,
    setContentType,
    updateSettings,
    updateConstraints,
    addTemplate,
    removeTemplate,
    availableBlocks,
    templatesByCategory,
    isBlockAvailable,
  }), [
    mode,
    contentType,
    availableBlocks,
    templates,
    constraints,
    settings,
    setMode,
    setContentType,
    updateSettings,
    updateConstraints,
    addTemplate,
    removeTemplate,
    templatesByCategory,
    isBlockAvailable,
  ]);

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
};

// Custom hook to use builder context
export const useBuilderContext = () => {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilderContext must be used within a BuilderProvider');
  }
  return context;
};

// Convenience hooks for specific context values
export const useBuilderMode = () => {
  const { mode, setMode, availableBlocks } = useBuilderContext();
  return { mode, setMode, availableBlocks };
};

export const useBuilderSettings = () => {
  const { settings, updateSettings } = useBuilderContext();
  return { settings, updateSettings };
};

export const useBuilderConstraints = () => {
  const { constraints, updateConstraints } = useBuilderContext();
  return { constraints, updateConstraints };
};

export const useBuilderTemplates = () => {
  const { templates, templatesByCategory, addTemplate, removeTemplate } = useBuilderContext();
  return { templates, templatesByCategory, addTemplate, removeTemplate };
};

export const useBlockAvailability = () => {
  const { isBlockAvailable, availableBlocks } = useBuilderContext();
  return { isBlockAvailable, availableBlocks };
};
