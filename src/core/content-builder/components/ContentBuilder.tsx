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
import { Toolbar } from './Toolbar';
import { BlockMenu } from './BlockMenu';
import { PropertyPanel } from './PropertyPanel';
import { TemplateGallery } from './TemplateGallery';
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
}

const SortableBlockItem: React.FC<SortableBlockItemProps> = ({
  block,
  isSelected,
  onSelect
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: block.id });

  const { duplicateBlock, deleteBlock } = useBuilderStore();
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative group rounded-lg border-2 transition-all
        ${isSelected
          ? 'border-primary-500 ring-2 ring-primary-500/20'
          : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
        }
      `}
    >
      {/* Block Controls */}
      <div className={`
        absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-1
        opacity-0 group-hover:opacity-100 transition-opacity
        ${isSelected ? 'opacity-100' : ''}
      `}>
        <button
          {...attributes}
          {...listeners}
          className="p-1.5 bg-white dark:bg-gray-800 rounded shadow-sm border border-gray-200 dark:border-gray-700 cursor-grab active:cursor-grabbing hover:bg-gray-50 dark:hover:bg-gray-700"
          title="Drag to reorder"
        >
          <GripVertical className="w-4 h-4 text-gray-500" />
        </button>
        <button
          onClick={() => duplicateBlock(block.id)}
          className="p-1.5 bg-white dark:bg-gray-800 rounded shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
          title="Duplicate block"
        >
          <Copy className="w-4 h-4 text-gray-500" />
        </button>
        <button
          onClick={() => deleteBlock(block.id)}
          className="p-1.5 bg-white dark:bg-gray-800 rounded shadow-sm border border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-900/30"
          title="Delete block"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </button>
      </div>

      {/* Block Content */}
      <div onClick={onSelect} className="cursor-pointer">
        <BlockRenderer
          block={block}
          isPreview={false}
          isSelected={isSelected}
        />
      </div>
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
      const oldIndex = blocks.findIndex(b => b.id === active.id);
      const newIndex = blocks.findIndex(b => b.id === over.id);
      const newBlocks = arrayMove(blocks, oldIndex, newIndex);
      reorderBlocks(newBlocks.map(b => b.id));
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
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
      </div>
    );
  }

  return (
    <div className={`flex h-screen bg-gray-50 dark:bg-gray-950 ${className}`}>
      {/* Left Sidebar - Block Menu */}
      {showBlockMenu && <BlockMenu />}

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Toolbar */}
        <Toolbar />

        {/* Canvas Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div
            className={`
              mx-auto bg-white dark:bg-gray-900 min-h-[600px] shadow-sm rounded-lg
              ${settings.previewDevice === 'mobile' ? 'max-w-[375px]' : ''}
              ${settings.previewDevice === 'tablet' ? 'max-w-[768px]' : ''}
              ${settings.previewDevice === 'desktop' ? 'max-w-[1200px]' : ''}
              transition-all duration-300
            `}
            style={settings.showGrid ? {
              backgroundImage: `
                linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
              `,
              backgroundSize: `${settings.gridSize * 4}px ${settings.gridSize * 4}px`,
            } : {}}
          >
            {isPreviewMode ? (
              // Preview Mode
              <div className="p-8 space-y-6">
                {blocks.map((block) => (
                  <BlockRenderer
                    key={block.id}
                    block={block}
                    isPreview={true}
                  />
                ))}
              </div>
            ) : (
              // Edit Mode with Drag and Drop
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              >
                <div className="p-8">
                  <SortableContext
                    items={blocks.map(b => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-6">
                      {blocks.map((block) => (
                        <SortableBlockItem
                          key={block.id}
                          block={block}
                          isSelected={selectedBlockId === block.id}
                          onSelect={() => selectBlock(block.id)}
                        />
                      ))}
                    </div>
                  </SortableContext>

                  {/* Empty State */}
                  {blocks.length === 0 && (
                    <div className="text-center py-20">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                        <Plus className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        Start building your content
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
                        Add blocks to create your content, or choose from our templates to get started quickly.
                      </p>
                      <div className="flex gap-3 justify-center">
                        <button
                          onClick={() => useBuilderStore.getState().toggleBlockMenu()}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                        >
                          Add Block
                        </button>
                        <button
                          onClick={() => useBuilderStore.getState().toggleTemplates()}
                          className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                          Choose Template
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <DragOverlay>
                  {activeId ? (
                    <div className="opacity-50">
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
      {selectedBlockId && <PropertyPanel />}

      {/* Template Gallery Modal */}
      {showTemplates && <TemplateGallery />}
    </div>
  );
};

export default ContentBuilder;
