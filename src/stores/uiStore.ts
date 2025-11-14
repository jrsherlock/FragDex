/**
 * UI Store (Zustand)
 * Manages UI state like modals, toasts, loading states
 */

import { create } from 'zustand';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

interface Modal {
  id: string;
  type: string;
  props?: Record<string, unknown>;
}

interface UIStore {
  // Toast state
  toasts: Toast[];
  showToast: (type: Toast['type'], message: string, duration?: number) => void;
  hideToast: (id: string) => void;
  clearToasts: () => void;

  // Modal state
  activeModal: Modal | null;
  showModal: (type: string, props?: Record<string, unknown>) => void;
  hideModal: () => void;

  // Loading states
  globalLoading: boolean;
  setGlobalLoading: (loading: boolean) => void;

  // Bottom sheet state
  bottomSheet: {
    isOpen: boolean;
    content: string | null;
    props?: Record<string, unknown>;
  };
  openBottomSheet: (content: string, props?: Record<string, unknown>) => void;
  closeBottomSheet: () => void;

  // Scanner state
  isScannerActive: boolean;
  setScannerActive: (active: boolean) => void;
}

let toastCounter = 0;

export const useUIStore = create<UIStore>((set) => ({
  // Toast state
  toasts: [],

  showToast: (type, message, duration = 3000) => {
    const id = `toast-${toastCounter++}`;
    const toast: Toast = { id, type, message, duration };

    set((state) => ({
      toasts: [...state.toasts, toast],
    }));

    // Auto-hide after duration
    if (duration > 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, duration);
    }
  },

  hideToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  clearToasts: () => set({ toasts: [] }),

  // Modal state
  activeModal: null,

  showModal: (type, props) =>
    set({
      activeModal: { id: `modal-${Date.now()}`, type, props },
    }),

  hideModal: () => set({ activeModal: null }),

  // Loading states
  globalLoading: false,
  setGlobalLoading: (globalLoading) => set({ globalLoading }),

  // Bottom sheet
  bottomSheet: {
    isOpen: false,
    content: null,
  },

  openBottomSheet: (content, props) =>
    set({
      bottomSheet: { isOpen: true, content, props },
    }),

  closeBottomSheet: () =>
    set({
      bottomSheet: { isOpen: false, content: null },
    }),

  // Scanner
  isScannerActive: false,
  setScannerActive: (isScannerActive) => set({ isScannerActive }),
}));
