import { useCallback, useRef, useState } from 'react';
import { QueryClient, useQueryClient } from '@tanstack/react-query';
import { logger } from './logger';

/**
 * Optimistic Updates Utility
 * Provides patterns for optimistic UI updates with rollback on error
 */

interface OptimisticUpdateConfig<T> {
  queryKey: unknown[];
  updateFn: (oldData: T | undefined) => T;
  rollbackOnError?: boolean;
  onError?: (error: Error, oldData: T | undefined) => void;
  onSuccess?: (newData: T) => void;
}

interface OptimisticMutationState<T> {
  status: 'idle' | 'pending' | 'success' | 'error';
  error: Error | null;
  originalData: T | undefined;
  optimisticData: T | undefined;
}

/**
 * Execute an optimistic update with automatic rollback
 */
export async function executeOptimisticUpdate<T>(
  queryClient: QueryClient,
  config: OptimisticUpdateConfig<T>,
  mutationFn: () => Promise<T>
): Promise<T> {
  const { queryKey, updateFn, rollbackOnError = true, onError, onSuccess } = config;
  
  // Cancel outgoing refetches
  await queryClient.cancelQueries({ queryKey });
  
  // Snapshot previous value
  const previousData = queryClient.getQueryData<T>(queryKey);
  
  // Optimistically update
  const optimisticData = updateFn(previousData);
  queryClient.setQueryData(queryKey, optimisticData);
  
  try {
    // Execute actual mutation
    const result = await mutationFn();
    
    // Update with actual result
    queryClient.setQueryData(queryKey, result);
    
    onSuccess?.(result);
    
    return result;
  } catch (error) {
    // Rollback on error
    if (rollbackOnError) {
      queryClient.setQueryData(queryKey, previousData);
    }
    
    const err = error instanceof Error ? error : new Error(String(error));
    onError?.(err, previousData);
    
    throw err;
  }
}

/**
 * React hook for optimistic mutations
 */
export function useOptimisticMutation<T, V>(
  queryKey: unknown[],
  mutationFn: (variables: V) => Promise<T>,
  updateFn: (oldData: T | undefined, variables: V) => T,
  options?: {
    rollbackOnError?: boolean;
    onError?: (error: Error, variables: V, context: { previousData: T | undefined }) => void;
    onSuccess?: (data: T, variables: V) => void;
  }
) {
  const queryClient = useQueryClient();
  const [state, setState] = useState<OptimisticMutationState<T>>({
    status: 'idle',
    error: null,
    originalData: undefined,
    optimisticData: undefined,
  });

  const mutate = useCallback(
    async (variables: V) => {
      setState((prev) => ({ ...prev, status: 'pending', error: null }));

      try {
        const result = await executeOptimisticUpdate(
          queryClient,
          {
            queryKey,
            updateFn: (oldData) => updateFn(oldData, variables),
            rollbackOnError: options?.rollbackOnError,
            onError: (error, oldData) => {
              options?.onError?.(error, variables, { previousData: oldData });
              setState((prev) => ({
                ...prev,
                status: 'error',
                error,
              }));
            },
            onSuccess: (newData) => {
              options?.onSuccess?.(newData, variables);
              setState((prev) => ({
                ...prev,
                status: 'success',
                optimisticData: newData,
              }));
            },
          },
          () => mutationFn(variables)
        );

        return result;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        logger.error('Optimistic mutation failed', err);
        throw err;
      }
    },
    [queryClient, queryKey, mutationFn, updateFn, options]
  );

  const reset = useCallback(() => {
    setState({
      status: 'idle',
      error: null,
      originalData: undefined,
      optimisticData: undefined,
    });
  }, []);

  return {
    mutate,
    reset,
    state,
    isPending: state.status === 'pending',
    isSuccess: state.status === 'success',
    isError: state.status === 'error',
    error: state.error,
  };
}

/**
 * Optimistic list operations
 */
export const optimisticListOperations = {
  /**
   * Add item to list optimistically
   */
  add: <T extends { id: string }>(
    oldData: T[] | undefined,
    newItem: T,
    position: 'start' | 'end' = 'start'
  ): T[] => {
    const list = oldData || [];
    if (position === 'start') {
      return [newItem, ...list];
    }
    return [...list, newItem];
  },

  /**
   * Update item in list optimistically
   */
  update: <T extends { id: string }>(
    oldData: T[] | undefined,
    updatedItem: Partial<T> & { id: string }
  ): T[] => {
    if (!oldData) return [];
    return oldData.map((item) =>
      item.id === updatedItem.id ? { ...item, ...updatedItem } : item
    );
  },

  /**
   * Remove item from list optimistically
   */
  remove: <T extends { id: string }>(
    oldData: T[] | undefined,
    itemId: string
  ): T[] => {
    if (!oldData) return [];
    return oldData.filter((item) => item.id !== itemId);
  },

  /**
   * Reorder items in list optimistically
   */
  reorder: <T extends { id: string; order: number }>(
    oldData: T[] | undefined,
    itemId: string,
    newOrder: number
  ): T[] => {
    if (!oldData) return [];
    
    const items = [...oldData];
    const itemIndex = items.findIndex((i) => i.id === itemId);
    if (itemIndex === -1) return items;
    
    const [movedItem] = items.splice(itemIndex, 1);
    items.splice(newOrder, 0, { ...movedItem, order: newOrder });
    
    // Recalculate order for all items
    return items.map((item, index) => ({
      ...item,
      order: index,
    }));
  },
};

/**
 * Optimistic single object operations
 */
export const optimisticObjectOperations = {
  /**
   * Update object properties optimistically
   */
  update: <T extends Record<string, unknown>>(
    oldData: T | undefined,
    updates: Partial<T>
  ): T => {
    if (!oldData) return updates as T;
    return { ...oldData, ...updates };
  },

  /**
   * Toggle boolean property
   */
  toggle: <T extends Record<string, unknown>>(
    oldData: T | undefined,
    property: keyof T
  ): T => {
    if (!oldData) return {} as T;
    return {
      ...oldData,
      [property]: !oldData[property],
    } as T;
    },

  /**
   * Increment/decrement numeric property
   */
  increment: <T extends Record<string, unknown>>(
    oldData: T | undefined,
    property: keyof T,
    delta: number = 1
  ): T => {
    if (!oldData) return {} as T;
    const current = (oldData[property] as number) || 0;
    return {
      ...oldData,
      [property]: current + delta,
    } as T;
  },
};

/**
 * Use optimistic toggle for boolean states
 */
export function useOptimisticToggle<T extends { id: string; isActive?: boolean }>(
  queryKey: unknown[],
  toggleFn: (id: string, currentState: boolean) => Promise<T>
) {
  const queryClient = useQueryClient();

  const toggle = async (item: T) => {
    const currentState = item.isActive ?? false;
    const newState = !currentState;

    return executeOptimisticUpdate<T>(
      queryClient,
      {
        queryKey,
        updateFn: (oldData) => {
          if (!oldData || !Array.isArray(oldData)) return oldData;
          return oldData.map((i: T) =>
            i.id === item.id ? { ...i, isActive: newState } : i
          ) as unknown as T;
        },
      },
      () => toggleFn(item.id, currentState)
    );
  };

  return { toggle };
}

/**
 * Batch optimistic updates
 */
export function useBatchOptimisticUpdate<T extends { id: string }>(
  queryKey: unknown[],
  batchUpdateFn: (items: T[]) => Promise<T[]>
) {
  const queryClient = useQueryClient();
  const pendingUpdates = useRef<Map<string, Partial<T>>>(new Map());

  const queueUpdate = useCallback((itemId: string, updates: Partial<T>) => {
    pendingUpdates.current.set(itemId, {
      ...pendingUpdates.current.get(itemId),
      ...updates,
    });
  }, []);

  const flushUpdates = useCallback(async () => {
    const updates = Array.from(pendingUpdates.current.entries());
    if (updates.length === 0) return;

    const currentData = queryClient.getQueryData<T[]>(queryKey) || [];
    
    // Apply all pending updates optimistically
    const optimisticData = currentData.map((item) => {
      const pendingUpdate = pendingUpdates.current.get(item.id);
      return pendingUpdate ? { ...item, ...pendingUpdate } : item;
    });

    queryClient.setQueryData(queryKey, optimisticData);

    try {
      // Send batch update
      const result = await batchUpdateFn(optimisticData);
      
      // Clear pending updates
      pendingUpdates.current.clear();
      
      // Update with server result
      queryClient.setQueryData(queryKey, result);
      
      return result;
    } catch (error) {
      // Rollback on error
      queryClient.setQueryData(queryKey, currentData);
      throw error;
    }
  }, [queryClient, queryKey, batchUpdateFn]);

  return {
    queueUpdate,
    flushUpdates,
    pendingCount: () => pendingUpdates.current.size,
    clearPending: () => pendingUpdates.current.clear(),
  };
}

export default {
  executeOptimisticUpdate,
  useOptimisticMutation,
  optimisticListOperations,
  optimisticObjectOperations,
  useOptimisticToggle,
  useBatchOptimisticUpdate,
};
