/**
 * Collection and Filter Type Definitions
 */

import { RarityLevel, UserFragrance } from './fragrance';

export interface Collection {
  id: string;
  userId: string;
  fragrances: UserFragrance[];
  stats: CollectionStats;
  createdAt: Date;
  lastModified: Date;
}

export interface CollectionStats {
  total: number;
  owned: number;
  wishlist: number;
  byBrand: Record<string, number>;
  byFamily: Record<string, number>;
  byRarity: Record<RarityLevel, number>;
  completionPercentages: {
    brand: Record<string, { owned: number; total: number; percentage: number }>;
    family: Record<string, { owned: number; total: number; percentage: number }>;
  };
}

export type SortOption =
  | 'name'
  | 'brand'
  | 'dateAdded'
  | 'lastWorn'
  | 'rating'
  | 'releaseDate'
  | 'wearCount'
  | 'rarity';

export type SortDirection = 'asc' | 'desc';

export interface FilterOptions {
  // Ownership
  showOwned?: boolean;
  showWishlist?: boolean;
  showShadow?: boolean; // Unowned fragrances in PokeDex view

  // Attributes
  brands?: string[];
  families?: string[];
  genders?: string[];
  rarities?: RarityLevel[];
  tags?: string[];

  // Ranges
  priceRange?: { min: number; max: number };
  releaseYearRange?: { min: number; max: number };
  ratingRange?: { min: number; max: number };

  // Search
  searchQuery?: string;
}

export interface CollectionView {
  viewMode: 'grid' | 'list' | 'pokedex';
  sortBy: SortOption;
  sortDirection: SortDirection;
  filters: FilterOptions;
  groupBy?: 'none' | 'brand' | 'family' | 'tag' | 'rarity';
}

export interface ScanResult {
  type: 'barcode' | 'image' | 'batch';
  timestamp: Date;
  success: boolean;
  fragrances: UserFragrance[];
  error?: string;
  confidence?: number; // 0-100 for image recognition
}
