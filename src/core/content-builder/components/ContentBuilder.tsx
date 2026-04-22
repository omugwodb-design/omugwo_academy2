import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useBuilderStore } from '../store/builderStore';
import { BlockRenderer } from './BlockRenderer';
import { VisualBlockWrapper } from './VisualBlockWrapper';
import { Toolbar } from './Toolbar';
import { BlockMenu } from './BlockMenu';
import { PropertyPanel } from './PropertyPanel';
import { TemplateGallery } from './TemplateGallery';
import { PostSettings } from './PostSettings';
import type { BuilderMode, ContentType, UnifiedBlock } from '../types/blocks';
import { GripVertical, Trash2, Copy, Plus } from 'lucide-react';

interface ContentBuilderProps {
  mode?: BuilderMode;
  contentType?: ContentType;
  contentId?: string;
  className?: string;
}

// Sortable Block Item Component
interface SortableBlockItemProps {
  block: UnifiedBlock;
  isSelected: boolean;
  onSelect: () => void;
  snapToGrid?: boolean;
  gridSize?: number;
}

const SortableBlockItem: React.FC<SortableBlockItemProps> = ({
  block,
  isSelected,
  onSelect,
  snapToGrid,
  gridSize
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: block.id });

  const { duplicateBlock, deleteBlock, updateBlock } = useBuilderStore();
  
  // Apply transform only in structured mode, otherwise VisualBlockWrapper handles positioning
  const isFreeform = block.meta?.layoutMode === 'freeform';
  
  const style = {
    transform: isFreeform ? undefined : CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isSelected ? 50 : (block.styles?.zIndex || 0),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative group transition-all duration-200
        ${isFreeform ? '' : 'mb-6'}
        ${isSelected && !isFreeform ? 'ring-2 ring-primary-500 ring-offset-4 rounded-xl' : ''}
      `}
    >
      <VisualBlockWrapper
        block={block}
        isSelected={isSelected}
        onSelect={onSelect}
        onUpdate={updateBlock}
        onDuplicate={() => duplicateBlock(block.id)}
        onDelete={() => deleteBlock(block.id)}
        snapToGrid={snapToGrid}
        gridSize={gridSize}
      >
        <div className="relative">
          {/* Drag Handle for Structured Mode */}
          {!isFreeform && (
            <div 
              {...attributes}
              {...listeners}
              className={`
                absolute -left-10 top-4 p-1.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 
                cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity z-20
                ${isSelected ? 'opacity-100' : ''}
              `}
            >
              <GripVertical className="w-4 h-4 text-gray-400" />
            </div>
          )}
          
          <BlockRenderer
            block={block}
            isPreview={false}
            isSelected={isSelected}
            onUpdate={updateBlock}
          />
        </div>
      </VisualBlockWrapper>
    </div>
  );
};

export const ContentBuilder: React.FC<ContentBuilderProps> = ({
  mode = 'website',
  contentType = 'page',
  contentId,
  className = ''
}) => {
  const [isReady, setIsReady] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const {
    blocks,
    selectedBlockId,
    selectBlock,
    reorderBlocks,
    loadContent,
    setMode,
    setContent,
    settings,
    showBlockMenu,
    showPostSettings,
    showTemplates,
    isPreviewMode
  } = useBuilderStore();

  // Configure sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  // Handle drag start
  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  // Handle drag end
  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      // Only reorder if not in freeform mode or if both blocks are structured
      const activeBlock = blocks.find(b => b.id === active.id);
      const overBlock = blocks.find(b => b.id === over.id);
      
      if (activeBlock?.meta?.layoutMode !== 'freeform' && overBlock?.meta?.layoutMode !== 'freeform') {
        const oldIndex = blocks.findIndex(b => b.id === active.id);
        const newIndex = blocks.findIndex(b => b.id === over.id);
        const newBlocks = arrayMove(blocks, oldIndex, newIndex);
        reorderBlocks(newBlocks.map(b => b.id));
      }
    }

    setActiveId(null);
  };

  // Sync mode and load content on mount
  useEffect(() => {
    const init = async () => {
      setMode(mode);
      setContent({ contentType });
      
      if (contentId) {
        await loadContent(contentId);
      }
      setIsReady(true);
    };
    init();
  }, [contentId, loadContent, mode, contentType, setMode, setContent]);

  if (!isReady) {
    return (
      <div className="flex items-center justify-center h-screen bg-white dark:bg-gray-950">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-4 border-primary-200 dark:border-primary-900 rounded-full" />
            <div className="absolute inset-0 border-4 border-primary-600 rounded-full border-t-transparent animate-spin" />
          </div>
          <span className="text-sm font-medium text-gray-500 animate-pulse uppercase tracking-widest">
            Initializing Canvas...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen bg-gray-100/50 dark:bg-gray-950/50 overflow-hidden ${className}`}>
      {/* Left Sidebar - Block Menu */}
      {showBlockMenu && <BlockMenu className="shadow-2xl z-40" />}

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Toolbar */}
        <Toolbar />

        {/* Canvas Content */}
        <div className="flex-1 overflow-auto p-12 custom-scrollbar bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px]">
          <div
            className={`
              mx-auto bg-white dark:bg-gray-900 min-h-[800px] shadow-[0_0_50px_rgba(0,0,0,0.1)] dark:shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out relative
              ${settings.previewDevice === 'mobile' ? 'max-w-[375px] rounded-[3rem] border-[12px] border-gray-900 dark:border-gray-800 ring-4 ring-gray-800 dark:ring-gray-700' : 'rounded-2xl'}
              ${settings.previewDevice === 'tablet' ? 'max-w-[768px] rounded-[2rem] border-[8px] border-gray-900 dark:border-gray-800' : ''}
              ${settings.previewDevice === 'desktop' ? 'max-w-[1240px]' : ''}
            `}
            style={settings.showGrid ? {
              backgroundImage: `
                linear-gradient(to right, rgba(99, 102, 241, 0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(99, 102, 241, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: `${settings.gridSize}px ${settings.gridSize}px`,
            } : {}}
          >
            {/* Phone notch for mobile preview */}
            {settings.previewDevice === 'mobile' && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 dark:bg-gray-800 rounded-b-3xl z-50 flex items-center justify-center gap-4">
                <div className="w-12 h-1 bg-gray-800 dark:bg-gray-700 rounded-full" />
                <div className="w-2 h-2 bg-gray-800 dark:bg-gray-700 rounded-full" />
              </div>
            )}

            {isPreviewMode ? (
              // Preview Mode
              <div className={`p-8 ${settings.previewDevice === 'mobile' ? 'pt-12' : ''}`}>
                <div className="space-y-0 relative min-h-full">
                  {blocks.map((block) => (
                    <BlockRenderer
                      key={block.id}
                      block={block}
                      isPreview={true}
                    />
                  ))}
                </div>
              </div>
            ) : (
              // Edit Mode with Hybrid Layout
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <div className={`relative min-h-full p-8 ${settings.previewDevice === 'mobile' ? 'pt-12' : ''}`}>
                  <SortableContext
                    items={blocks.map(b => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="relative min-h-[600px]">
                      {blocks.map((block) => (
                        <SortableBlockItem
                          key={block.id}
                          block={block}
                          isSelected={selectedBlockId === block.id}
                          onSelect={() => selectBlock(block.id)}
                          snapToGrid={settings.snapToGrid}
                          gridSize={settings.gridSize}
                        />
                      ))}
                    </div>
                  </SortableContext>

                  {/* Empty State */}
                  {blocks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-40 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl m-8 group hover:border-primary-500/50 transition-colors">
                      <div className="w-24 h-24 bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-primary-900/20 dark:to-indigo-900/20 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                        <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center">
                          <Plus className="w-8 h-8 text-primary-600 animate-pulse" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Canvas is Ready
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-xs text-center mb-8">
                        Design your story using our premium block system. Drag and drop anywhere.
                      </p>
                      <div className="flex gap-4">
                        <button
                          onClick={() => useBuilderStore.getState().toggleBlockMenu()}
                          className="px-6 py-3 bg-primary-600 text-white rounded-xl font-bold shadow-xl shadow-primary-500/30 hover:bg-primary-700 hover:scale-105 active:scale-95 transition-all"
                        >
                          Add Elements
                        </button>
                        <button
                          onClick={() => useBuilderStore.getState().toggleTemplates()}
                          className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl font-bold shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                        >
                          Use Template
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <DragOverlay dropAnimation={null}>
                  {activeId ? (
                    <div className="opacity-40 scale-95 pointer-events-none ring-2 ring-primary-500/30 rounded-xl overflow-hidden">
                      <BlockRenderer
                        block={blocks.find(b => b.id === activeId)!}
                        isPreview
                      />
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Property Panel */}
      {selectedBlockId && <PropertyPanel className="z-40 shadow-[-10px_0_30px_rgba(0,0,0,0.05)]" />}

      {/* Post Settings Modal */}
      {showPostSettings && <PostSettings />}

      {/* Template Gallery Modal */}
      {showTemplates && <TemplateGallery />}
    </div>
  );
};

export default ContentBuilder;
