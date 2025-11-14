/**
 * Collection Store (Zustand)
 * Manages user's fragrance collection, filters, and view settings
 */

import { create } from 'zustand';
import { UserFragrance, FilterOptions, SortOption, SortDirection } from '../types';

interface CollectionStore {
  // State
  fragrances: UserFragrance[];
  isLoading: boolean;
  error: string | null;

  // View settings
  viewMode: 'grid' | 'list' | 'pokedex';
  sortBy: SortOption;
  sortDirection: SortDirection;
  filters: FilterOptions;

  // Actions - Collection management
  setFragrances: (fragrances: UserFragrance[]) => void;
  addFragrance: (fragrance: UserFragrance) => void;
  updateFragrance: (id: string, updates: Partial<UserFragrance>) => void;
  removeFragrance: (id: string) => void;
  toggleWishlist: (id: string) => void;
  toggleOwned: (id: string) => void;

  // Actions - View settings
  setViewMode: (mode: 'grid' | 'list' | 'pokedex') => void;
  setSortBy: (sortBy: SortOption) => void;
  setSortDirection: (direction: SortDirection) => void;
  setFilters: (filters: FilterOptions) => void;
  clearFilters: () => void;

  // Actions - Bulk operations
  importFragrances: (fragrances: UserFragrance[]) => void;
  clearCollection: () => void;

  // Computed/derived data
  getFilteredFragrances: () => UserFragrance[];
  getStats: () => {
    total: number;
    owned: number;
    wishlist: number;
    byBrand: Record<string, number>;
  };
}

export const useCollectionStore = create<CollectionStore>((set, get) => ({
  // Initial state
  fragrances: [],
  isLoading: false,
  error: null,

  // View settings defaults
  viewMode: 'grid',
  sortBy: 'dateAdded',
  sortDirection: 'desc',
  filters: {
    showOwned: true,
    showWishlist: true,
    showShadow: false,
  },

  // Collection management actions
  setFragrances: (fragrances) => set({ fragrances }),

  addFragrance: (fragrance) =>
    set((state) => ({
      fragrances: [...state.fragrances, fragrance],
    })),

  updateFragrance: (id, updates) =>
    set((state) => ({
      fragrances: state.fragrances.map((f) =>
        f.userCollectionId === id ? { ...f, ...updates } : f
      ),
    })),

  removeFragrance: (id) =>
    set((state) => ({
      fragrances: state.fragrances.filter((f) => f.userCollectionId !== id),
    })),

  toggleWishlist: (id) =>
    set((state) => ({
      fragrances: state.fragrances.map((f) =>
        f.userCollectionId === id ? { ...f, wishlist: !f.wishlist } : f
      ),
    })),

  toggleOwned: (id) =>
    set((state) => ({
      fragrances: state.fragrances.map((f) =>
        f.userCollectionId === id ? { ...f, owned: !f.owned } : f
      ),
    })),

  // View settings actions
  setViewMode: (viewMode) => set({ viewMode }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortDirection: (sortDirection) => set({ sortDirection }),
  setFilters: (filters) => set({ filters }),
  clearFilters: () =>
    set({
      filters: {
        showOwned: true,
        showWishlist: true,
        showShadow: false,
      },
    }),

  // Bulk operations
  importFragrances: (fragrances) =>
    set((state) => ({
      fragrances: [...state.fragrances, ...fragrances],
    })),

  clearCollection: () => set({ fragrances: [] }),

  // Computed data
  getFilteredFragrances: () => {
    const { fragrances, filters, sortBy, sortDirection } = get();

    let filtered = [...fragrances];

    // Apply filters
    if (!filters.showOwned) {
      filtered = filtered.filter((f) => !f.owned);
    }
    if (!filters.showWishlist) {
      filtered = filtered.filter((f) => !f.wishlist);
    }

    // Filter by brands
    if (filters.brands && filters.brands.length > 0) {
      filtered = filtered.filter((f) => filters.brands!.includes(f.brand.name));
    }

    // Filter by tags
    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter((f) =>
        f.tags.some((tag) => filters.tags!.includes(tag.name))
      );
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (f) =>
          f.name.toLowerCase().includes(query) ||
          f.brand.name.toLowerCase().includes(query) ||
          f.notes.some((n) => n.name.toLowerCase().includes(query))
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'brand':
          comparison = a.brand.name.localeCompare(b.brand.name);
          break;
        case 'dateAdded':
          comparison =
            (a.acquisitionDate?.getTime() || 0) - (b.acquisitionDate?.getTime() || 0);
          break;
        case 'lastWorn':
          comparison = (a.lastWorn?.getTime() || 0) - (b.lastWorn?.getTime() || 0);
          break;
        case 'rating':
          comparison = (a.rating || 0) - (b.rating || 0);
          break;
        case 'wearCount':
          comparison = (a.wearCount || 0) - (b.wearCount || 0);
          break;
        default:
          comparison = 0;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  },

  getStats: () => {
    const { fragrances } = get();

    const stats = {
      total: fragrances.length,
      owned: fragrances.filter((f) => f.owned).length,
      wishlist: fragrances.filter((f) => f.wishlist).length,
      byBrand: {} as Record<string, number>,
    };

    fragrances.forEach((f) => {
      stats.byBrand[f.brand.name] = (stats.byBrand[f.brand.name] || 0) + 1;
    });

    return stats;
  },
}));
