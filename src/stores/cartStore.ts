import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Enhanced cart item with metadata
export interface CartItem {
  courseId: string;
  quantity: number;
  price: number;
  currency: string;
  title?: string;
  thumbnail?: string;
  instructorName?: string;
  addedAt: string;
}

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  discountAmount: number;
  isLoading: boolean;
  lastSyncedAt: string | null;
}

interface CartActions {
  // Item management
  addItem: (item: Omit<CartItem, 'addedAt' | 'quantity'>) => void;
  addCourse: (courseId: string) => void;
  removeItem: (courseId: string) => void;
  updateQuantity: (courseId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Cart queries
  hasItem: (courseId: string) => boolean;
  getItem: (courseId: string) => CartItem | undefined;
  getTotal: () => number;
  getTotalWithDiscount: () => number;
  getItemCount: () => number;
  
  // Coupon management
  applyCoupon: (code: string, discountAmount: number) => void;
  removeCoupon: () => void;
  
  // Sync status
  markSynced: () => void;
  setLoading: (loading: boolean) => void;
  
  // Merge cart (for logged-in users)
  mergeCart: (serverItems: CartItem[]) => void;
}

const CART_VERSION = 2;

// Storage with migration support
const storage = {
  getItem: (name: string): string | null => {
    try {
      const item = localStorage.getItem(name);
      if (!item) return null;
      
      const parsed = JSON.parse(item);
      
      // Version check for migrations
      if (parsed.state?.version !== CART_VERSION) {
        return migrateCartData(parsed);
      }
      
      return item;
    } catch {
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    localStorage.setItem(name, value);
  },
  removeItem: (name: string): void => {
    localStorage.removeItem(name);
  },
};

// Migration logic for cart data
function migrateCartData(data: { state?: { items?: CartItem[]; couponCode?: string; discountAmount?: number } }): string | null {
  if (!data.state) return null;
  
  const migratedItems = (data.state.items || []).map((item) => ({
    ...item,
    quantity: item.quantity || 1,
    addedAt: item.addedAt || new Date().toISOString(),
  }));
  
  return JSON.stringify({
    state: {
      items: migratedItems,
      couponCode: data.state.couponCode || null,
      discountAmount: data.state.discountAmount || 0,
      isLoading: false,
      lastSyncedAt: null,
      version: CART_VERSION,
    },
    version: CART_VERSION,
  });
}

export const useCartStore = create<CartState & CartActions>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      discountAmount: 0,
      isLoading: false,
      lastSyncedAt: null,

      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find((i) => i.courseId === item.courseId);
        
        if (existingItem) {
          set({
            items: items.map((i) =>
              i.courseId === item.courseId
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          const newItem: CartItem = {
            ...item,
            quantity: 1,
            addedAt: new Date().toISOString(),
          };
          set({ items: [...items, newItem] });
        }
      },

      addCourse: (courseId) => {
        get().addItem({
          courseId,
          price: 0, // This should be updated on the checkout page or pre-fetched
          currency: 'NGN',
        });
      },

      removeItem: (courseId) => {
        set({
          items: get().items.filter((i) => i.courseId !== courseId),
        });
      },

      updateQuantity: (courseId, quantity) => {
        if (quantity < 1) {
          get().removeItem(courseId);
          return;
        }
        
        set({
          items: get().items.map((i) =>
            i.courseId === courseId ? { ...i, quantity } : i
          ),
        });
      },

      clearCart: () => {
        set({
          items: [],
          couponCode: null,
          discountAmount: 0,
        });
      },

      hasItem: (courseId) => {
        return get().items.some((i) => i.courseId === courseId);
      },

      getItem: (courseId) => {
        return get().items.find((i) => i.courseId === courseId);
      },

      getTotal: () => {
        return get().items.reduce((sum, item) => {
          return sum + item.price * item.quantity;
        }, 0);
      },

      getTotalWithDiscount: () => {
        const total = get().getTotal();
        const discount = get().discountAmount;
        return Math.max(0, total - discount);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      applyCoupon: (code, discountAmount) => {
        set({ couponCode: code, discountAmount });
      },

      removeCoupon: () => {
        set({ couponCode: null, discountAmount: 0 });
      },

      markSynced: () => {
        set({ lastSyncedAt: new Date().toISOString() });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      mergeCart: (serverItems) => {
        const localItems = get().items;
        const itemMap = new Map(localItems.map((i) => [i.courseId, i]));
        
        serverItems.forEach((serverItem) => {
          const existing = itemMap.get(serverItem.courseId);
          if (existing) {
            if (serverItem.addedAt > existing.addedAt) {
              itemMap.set(serverItem.courseId, {
                ...serverItem,
                quantity: Math.max(existing.quantity, serverItem.quantity),
              });
            }
          } else {
            itemMap.set(serverItem.courseId, serverItem);
          }
        });
        
        set({
          items: Array.from(itemMap.values()),
          lastSyncedAt: new Date().toISOString(),
        });
      },
    }),
    {
      name: 'omugwo_cart_v2',
      storage: storage as any,
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        discountAmount: state.discountAmount,
        isLoading: false,
        lastSyncedAt: state.lastSyncedAt,
        version: CART_VERSION,
      }),
    }
  )
);

// Selectors for computed values
export const selectCartTotal = (state: CartState & CartActions) => state.getTotal();
export const selectCartItemCount = (state: CartState & CartActions) => state.getItemCount();
export const selectHasItem = (courseId: string) => (state: CartState & CartActions) => state.hasItem(courseId);

export default useCartStore;
