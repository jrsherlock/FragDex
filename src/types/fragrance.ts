/**
 * Core Fragrance Type Definitions
 */

export interface FragranceNote {
  id: string;
  name: string;
  category: 'top' | 'middle' | 'base';
}

export interface Accord {
  id: string;
  name: string;
  intensity: number; // 0-100
}

export interface FragranceFamily {
  id: string;
  name: string;
  subcategory?: string;
}

export interface PriceRange {
  min: number;
  max: number;
  currency: string;
  size?: string; // e.g., "50ml", "100ml"
}

export interface BrandInfo {
  id: string;
  name: string;
  country?: string;
  logoUrl?: string;
}

export interface FragranceRating {
  average: number; // 0-5
  count: number;
  distribution?: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export type RarityLevel = 'common' | 'uncommon' | 'rare' | 'legendary';

export interface Fragrance {
  id: string;
  name: string;
  brand: BrandInfo;

  // Identification
  barcode?: string; // UPC/EAN
  sku?: string;

  // Visual
  imageUrl?: string;
  bottleImages?: string[];

  // Scent profile
  notes: FragranceNote[];
  accords: Accord[];
  family: FragranceFamily;
  description?: string;

  // Metadata
  releaseYear?: number;
  perfumer?: string[];
  concentration?: 'EDT' | 'EDP' | 'Parfum' | 'Cologne' | 'EdC' | 'Extrait';
  gender?: 'Male' | 'Female' | 'Unisex';

  // Commercial
  priceRange?: PriceRange;
  availability?: 'available' | 'discontinued' | 'limited';

  // Community data
  rating?: FragranceRating;
  popularity?: number; // 0-100

  // Data sourcing
  dataSource: 'fragrantica' | 'basenotes' | 'parfumo' | 'manual';
  lastUpdated: Date;
}

export interface UserFragrance extends Fragrance {
  // User-specific data
  userCollectionId: string;

  // Ownership
  owned: boolean;
  quantity?: number;
  acquisitionDate?: Date;
  purchasePrice?: number;
  purchaseLocation?: string;

  // Status
  wishlist: boolean;
  rarity?: RarityLevel;

  // Personal tracking
  tags: Tag[];
  wearCount?: number;
  lastWorn?: Date;
  rating?: number; // User's personal rating 0-5

  // Notes and media
  notes?: UserNote[];
  userPhotos?: string[];

  // Premium features
  authenticityVerified?: boolean;
  authenticityScore?: number;
  batchCode?: string;
}

export interface Tag {
  id: string;
  name: string;
  category?: 'occasion' | 'season' | 'mood' | 'scent_family' | 'custom';
  color?: string;
  icon?: string;
  createdBy?: 'user' | 'ai' | 'system';
  usageCount?: number;
}

export interface UserNote {
  id: string;
  fragranceId: string;
  userId: string;
  content: string;
  photos?: string[];
  wearDate?: Date;
  occasion?: string;
  weather?: string;
  visibility: 'public' | 'friends' | 'private';
  likes?: number;
  createdAt: Date;
  updatedAt: Date;
}
