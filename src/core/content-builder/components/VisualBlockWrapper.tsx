import React, { useState, useRef, useCallback, useEffect } from 'react';
import type { UnifiedBlock, BlockStyles } from '../types/blocks';

interface VisualBlockWrapperProps {
  block: UnifiedBlock;
  children: React.ReactNode;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (blockId: string, updates: Partial<UnifiedBlock>) => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  isPreview?: boolean;
  snapToGrid?: boolean;
  gridSize?: number;
}

// Resize handle positions
type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export const VisualBlockWrapper: React.FC<VisualBlockWrapperProps> = ({
  block,
  children,
  isSelected,
  onSelect,
  onUpdate,
  onDuplicate,
  onDelete,
  isPreview = false,
  snapToGrid = true,
  gridSize = 8,
}) => {
  const blockRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [resizeHandle, setResizeHandle] = useState<ResizeHandle | null>(null);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });

  // Get current dimensions
  const getCurrentDimensions = useCallback(() => {
    if (!blockRef.current) return { width: 0, height: 0, x: 0, y: 0 };
    const rect = blockRef.current.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      x: parseFloat(block.styles?.position === 'absolute' ? (block.styles.left as string)?.toString() || '0' : '0'),
      y: parseFloat(block.styles?.position === 'absolute' ? (block.styles.top as string)?.toString() || '0' : '0'),
    };
  }, [block.styles]);

  // Snap value to grid
  const snapToGridValue = useCallback((value: number) => {
    if (!snapToGrid) return value;
    return Math.round(value / gridSize) * gridSize;
  }, [snapToGrid, gridSize]);

  // Handle resize start
  const handleResizeStart = useCallback((e: React.MouseEvent, handle: ResizeHandle) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setResizeHandle(handle);
  }, []);

  // Handle drag start
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    const isFreeform = block.meta?.layoutMode === 'freeform' || block.styles?.position === 'absolute';
    if (!isFreeform || isPreview) return;
    // Don't drag if clicking resize handle or input/textarea
    if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA' || (e.target as HTMLElement).closest('.resize-handle')) return;
    
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    onSelect(); // Ensure selected when dragging
  }, [block, isPreview, onSelect]);

  const resizeState = useRef({ startX: 0, startY: 0, initialWidth: 0, initialHeight: 0 });

  // Handle mouse move for resize
  useEffect(() => {
    if (!isResizing || !resizeHandle || !blockRef.current) return;

    // Capture initial state ONCE when resize starts
    const rect = blockRef.current.getBoundingClientRect();
    resizeState.current = {
      startX: 0,
      startY: 0,
      initialWidth: rect.width,
      initialHeight: rect.height
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Initialize start position on first move
      if (resizeState.current.startX === 0 && resizeState.current.startY === 0) {
        resizeState.current.startX = e.clientX;
        resizeState.current.startY = e.clientY;
        return;
      }

      const { startX, startY, initialWidth, initialHeight } = resizeState.current;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      let newWidth = initialWidth;
      let newHeight = initialHeight;

      // Calculate new dimensions based on handle
      if (resizeHandle.includes('e')) {
        newWidth = snapToGridValue(initialWidth + deltaX);
      }
      if (resizeHandle.includes('w')) {
        newWidth = snapToGridValue(initialWidth - deltaX);
      }
      if (resizeHandle.includes('s')) {
        newHeight = snapToGridValue(initialHeight + deltaY);
      }
      if (resizeHandle.includes('n')) {
        newHeight = snapToGridValue(initialHeight - deltaY);
      }

      // Minimum size constraints
      newWidth = Math.max(50, newWidth);
      newHeight = Math.max(20, newHeight);

      // Update block styles - updateBlock in builderStore will merge these automatically
      onUpdate(block.id, {
        styles: {
          width: `${newWidth}px`,
          height: `${newHeight}px`,
          minHeight: `${newHeight}px`,
        },
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      setResizeHandle(null);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeHandle, block.id, onUpdate, snapToGridValue]); // Removed block.styles
  // Handle mouse move for drag
  useEffect(() => {
    if (!isDragging || !blockRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const currentLeft = parseFloat(block.styles?.left as string || '0');
      const currentTop = parseFloat(block.styles?.top as string || '0');
      
      const newLeft = snapToGridValue(currentLeft + e.movementX);
      const newTop = snapToGridValue(currentTop + e.movementY);

      onUpdate(block.id, {
        styles: {
          ...block.styles,
          position: 'absolute',
          left: `${newLeft}px`,
          top: `${newTop}px`,
        },
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, block.id, block.styles, onUpdate, snapToGridValue]);

  // Handle context menu
  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowContextMenu(true);
    setContextMenuPos({ x: e.clientX, y: e.clientY });
  }, []);

  // Close context menu on click outside
  useEffect(() => {
    if (!showContextMenu) return;
    
    const handleClickOutside = () => setShowContextMenu(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showContextMenu]);

  // Layer controls
  const handleBringForward = useCallback(() => {
    const currentZ = block.styles?.zIndex || 0;
    onUpdate(block.id, {
      styles: { ...block.styles, zIndex: currentZ + 1 },
    });
  }, [block.id, block.styles, onUpdate]);

  const handleSendBackward = useCallback(() => {
    const currentZ = block.styles?.zIndex || 0;
    onUpdate(block.id, {
      styles: { ...block.styles, zIndex: Math.max(0, currentZ - 1) },
    });
  }, [block.id, block.styles, onUpdate]);

  // Resize handles component
  const ResizeHandles = () => {
    if (!isSelected || isPreview) return null;

    const handles: { position: ResizeHandle; cursor: string; className: string }[] = [
      { position: 'n', cursor: 'ns-resize', className: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
      { position: 's', cursor: 'ns-resize', className: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
      { position: 'e', cursor: 'ew-resize', className: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
      { position: 'w', cursor: 'ew-resize', className: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' },
      { position: 'ne', cursor: 'nesw-resize', className: 'top-0 right-0 translate-x-1/2 -translate-y-1/2' },
      { position: 'nw', cursor: 'nwse-resize', className: 'top-0 left-0 -translate-x-1/2 -translate-y-1/2' },
      { position: 'se', cursor: 'nwse-resize', className: 'bottom-0 right-0 translate-x-1/2 translate-y-1/2' },
      { position: 'sw', cursor: 'nesw-resize', className: 'bottom-0 left-0 -translate-x-1/2 translate-y-1/2' },
    ];

    return (
      <>
        {handles.map(({ position, cursor, className }) => (
          <div
            key={position}
            className={`resize-handle absolute w-3 h-3 bg-white border-2 border-primary-500 rounded-sm ${className}`}
            style={{ cursor }}
            onMouseDown={(e) => handleResizeStart(e, position)}
          />
        ))}
      </>
    );
  };

  // Context menu component
  const ContextMenu = () => {
    if (!showContextMenu) return null;

    return (
      <div
        className="fixed z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-1 min-w-[160px]"
        style={{ left: contextMenuPos.x, top: contextMenuPos.y }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => {
            onDuplicate?.();
            setShowContextMenu(false);
          }}
          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Duplicate
        </button>
        <button
          onClick={() => {
            handleBringForward();
            setShowContextMenu(false);
          }}
          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          Bring Forward
        </button>
        <button
          onClick={() => {
            handleSendBackward();
            setShowContextMenu(false);
          }}
          className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          Send Backward
        </button>
        <hr className="my-1 border-gray-200 dark:border-gray-700" />
        <button
          onClick={() => {
            onDelete?.();
            setShowContextMenu(false);
          }}
          className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Delete
        </button>
      </div>
    );
  };

  // Quick action toolbar
  const QuickActions = () => {
    if (!isSelected || isPreview) return null;

    return (
      <div className="absolute -top-10 right-0 flex items-center gap-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDuplicate?.();
          }}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-400"
          title="Duplicate"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleBringForward();
          }}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-400"
          title="Bring Forward"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleSendBackward();
          }}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded text-gray-600 dark:text-gray-400"
          title="Send Backward"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div className="w-px h-4 bg-gray-200 dark:bg-gray-700" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.();
          }}
          className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded text-red-600 dark:text-red-400"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    );
  };

  if (isPreview) {
    return <>{children}</>;
  }

  return (
    <div
      ref={blockRef}
      className={`relative transition-all duration-150 ${isSelected ? 'z-10' : ''}`}
      style={{
        position: block.styles?.position,
        left: block.styles?.left,
        top: block.styles?.top,
        width: block.styles?.width,
        minHeight: block.styles?.minHeight,
        zIndex: block.styles?.zIndex,
        padding: '2px', // Add slight padding to make clicking borders easier
      }}
      onMouseDown={handleDragStart}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onContextMenu={handleContextMenu}
    >
      {/* Selection border */}
      {isSelected && (
        <div className="absolute inset-0 border-2 border-primary-500 rounded pointer-events-none" />
      )}

      {/* Content */}
      {children}

      {/* Resize handles */}
      <ResizeHandles />

      {/* Quick actions toolbar */}
      <QuickActions />

      {/* Context menu */}
      <ContextMenu />

      {/* Block type indicator */}
      {isSelected && (
        <div className="absolute -top-6 left-0 px-2 py-0.5 bg-primary-600 text-white text-xs rounded font-medium">
          {block.type}
        </div>
      )}
    </div>
  );
};
