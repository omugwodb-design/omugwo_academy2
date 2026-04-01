import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Draft Store - Persistent draft storage for forms
 * Keeps unsaved form data across page refreshes and sessions
 */

export interface DraftData {
  data: Record<string, unknown>;
  savedAt: string;
  version: number;
}

interface DraftState {
  drafts: Record<string, DraftData>;
  isLoading: boolean;
}

interface DraftActions {
  // Draft management
  saveDraft: (key: string, data: Record<string, unknown>) => void;
  getDraft: (key: string) => DraftData | null;
  deleteDraft: (key: string) => void;
  hasDraft: (key: string) => boolean;
  clearAllDrafts: () => void;
  
  // Bulk operations
  getAllDrafts: () => Record<string, DraftData>;
  getDraftsByPrefix: (prefix: string) => Record<string, DraftData>;
  clearDraftsByPrefix: (prefix: string) => void;
  
  // Metadata
  getDraftAge: (key: string) => number | null; // in milliseconds
  isDraftStale: (key: string, maxAgeMs?: number) => boolean;
  
  // Utility
  setLoading: (loading: boolean) => void;
}

// Draft storage configuration
const DRAFT_VERSION = 1;
const DEFAULT_MAX_DRAFT_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export const useDraftStore = create<DraftState & DraftActions>()(
  persist(
    (set, get) => ({
      drafts: {},
      isLoading: false,

      saveDraft: (key, data) => {
        set((state) => ({
          drafts: {
            ...state.drafts,
            [key]: {
              data,
              savedAt: new Date().toISOString(),
              version: DRAFT_VERSION,
            },
          },
        }));
      },

      getDraft: (key) => {
        const draft = get().drafts[key];
        if (!draft) return null;
        return draft;
      },

      deleteDraft: (key) => {
        set((state) => {
          const { [key]: _, ...rest } = state.drafts;
          return { drafts: rest };
        });
      },

      hasDraft: (key) => {
        return key in get().drafts;
      },

      clearAllDrafts: () => {
        set({ drafts: {} });
      },

      getAllDrafts: () => {
        return get().drafts;
      },

      getDraftsByPrefix: (prefix) => {
        const drafts = get().drafts;
        return Object.entries(drafts).reduce((acc, [key, value]) => {
          if (key.startsWith(prefix)) {
            acc[key] = value;
          }
          return acc;
        }, {} as Record<string, DraftData>);
      },

      clearDraftsByPrefix: (prefix) => {
        set((state) => {
          const filteredDrafts = Object.entries(state.drafts).reduce(
            (acc, [key, value]) => {
              if (!key.startsWith(prefix)) {
                acc[key] = value;
              }
              return acc;
            },
            {} as Record<string, DraftData>
          );
          return { drafts: filteredDrafts };
        });
      },

      getDraftAge: (key) => {
        const draft = get().drafts[key];
        if (!draft) return null;
        return Date.now() - new Date(draft.savedAt).getTime();
      },

      isDraftStale: (key, maxAgeMs = DEFAULT_MAX_DRAFT_AGE) => {
        const age = get().getDraftAge(key);
        if (age === null) return true;
        return age > maxAgeMs;
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'omugwo_drafts_v1',
      partialize: (state) => ({
        drafts: state.drafts,
      }),
    }
  )
);

/**
 * Helper functions for common draft operations
 */

// Course creation/editing drafts
export const useCourseDraft = (courseId?: string) => {
  const key = courseId ? `course_edit_${courseId}` : 'course_create';
  const store = useDraftStore();

  return {
    save: (data: Record<string, unknown>) => store.saveDraft(key, data),
    load: () => store.getDraft(key)?.data || null,
    clear: () => store.deleteDraft(key),
    hasDraft: () => store.hasDraft(key),
  };
};

// Post/comment drafts
export const usePostDraft = (postId?: string) => {
  const key = postId ? `post_edit_${postId}` : 'post_create';
  const store = useDraftStore();

  return {
    save: (data: Record<string, unknown>) => store.saveDraft(key, data),
    load: () => store.getDraft(key)?.data || null,
    clear: () => store.deleteDraft(key),
    hasDraft: () => store.hasDraft(key),
  };
};

// Profile drafts
export const useProfileDraft = (userId: string) => {
  const key = `profile_${userId}`;
  const store = useDraftStore();

  return {
    save: (data: Record<string, unknown>) => store.saveDraft(key, data),
    load: () => store.getDraft(key)?.data || null,
    clear: () => store.deleteDraft(key),
    hasDraft: () => store.hasDraft(key),
  };
};

// Generic form draft hook
export function useFormDraft(formId: string) {
  const store = useDraftStore();
  const key = `form_${formId}`;

  return {
    saveDraft: (data: Record<string, unknown>) => store.saveDraft(key, data),
    loadDraft: () => store.getDraft(key)?.data || null,
    deleteDraft: () => store.deleteDraft(key),
    hasDraft: () => store.hasDraft(key),
    draftAge: () => store.getDraftAge(key),
    isStale: (maxAgeMs?: number) => store.isDraftStale(key, maxAgeMs),
  };
}

export default useDraftStore;
