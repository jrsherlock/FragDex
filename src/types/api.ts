/**
 * API Request and Response Type Definitions
 */

import { Fragrance, UserFragrance, Tag, UserNote } from './fragrance';
import { User } from './user';

// Generic API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    timestamp: string;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Scan endpoints
export interface BarcodeScanRequest {
  barcode: string;
  userId: string;
}

export interface ImageScanRequest {
  imageUri: string; // Base64 or file URI
  userId: string;
}

export interface ScanResponse {
  fragrance: Fragrance | null;
  confidence: number; // 0-100
  suggestions?: Fragrance[]; // Alternative matches
  source: 'database' | 'ai' | 'manual_required';
}

// Fragrance endpoints
export interface AddFragranceRequest {
  fragranceId: string;
  userId: string;
  owned: boolean;
  wishlist: boolean;
  acquisitionDate?: string;
  purchasePrice?: number;
  tags?: string[];
  notes?: string;
}

export interface UpdateFragranceRequest {
  userCollectionId: string;
  updates: {
    owned?: boolean;
    wishlist?: boolean;
    rating?: number;
    tags?: string[];
    wearCount?: number;
    lastWorn?: string;
    notes?: string;
  };
}

export interface FragranceDetailResponse {
  fragrance: UserFragrance;
  recommendations?: Fragrance[];
  similarOwned?: UserFragrance[];
}

// Tag endpoints
export interface TagSuggestionsRequest {
  fragranceId: string;
  userId: string;
  context?: {
    existingTags?: string[];
    notes?: string[];
  };
}

export interface TagSuggestionsResponse {
  suggestions: Tag[];
  reasoning?: Record<string, string>; // tagId -> explanation
}

// Premium endpoints
export interface AuthenticityCheckRequest {
  fragranceId: string;
  images: string[]; // URLs or Base64
  batchCode?: string;
  purchaseSource?: string;
}

export interface AuthenticityCheckResponse {
  score: number; // 0-100
  verdict: 'authentic' | 'suspicious' | 'counterfeit' | 'uncertain';
  flags: {
    type: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }[];
  recommendations: string[];
}

// Social endpoints
export interface FeedRequest {
  userId: string;
  page?: number;
  limit?: number;
  filter?: 'following' | 'discover' | 'trending';
}

export interface FeedItem {
  id: string;
  type: 'note' | 'collection_milestone' | 'new_fragrance';
  user: Pick<User, 'id' | 'username' | 'displayName' | 'avatarUrl'>;
  content: UserNote | { fragrances: UserFragrance[]; milestone: string };
  createdAt: string;
  likes: number;
  comments: number;
  isLiked?: boolean;
}

export interface RecommendationsRequest {
  userId: string;
  context?: 'similar_to' | 'based_on_collection' | 'trending' | 'new_releases';
  referenceFragranceId?: string;
  limit?: number;
}

export interface RecommendationsResponse {
  recommendations: Array<{
    fragrance: Fragrance;
    score: number; // 0-100 match score
    reason: string;
    matchedAttributes: string[];
  }>;
}

// Analytics (Premium)
export interface AnalyticsRequest {
  userId: string;
  period: 'week' | 'month' | 'year' | 'all_time';
}

export interface AnalyticsResponse {
  wearPatterns: {
    byDay: Record<string, number>;
    byFragrance: Array<{ fragranceId: string; count: number }>;
    byFamily: Record<string, number>;
  };
  costPerWear: Array<{
    fragranceId: string;
    totalCost: number;
    wearCount: number;
    costPerWear: number;
  }>;
  collectionGrowth: Array<{
    date: string;
    total: number;
    owned: number;
    wishlist: number;
  }>;
  valueEstimate: {
    total: number;
    byBrand: Record<string, number>;
    mostValuable: UserFragrance[];
  };
}
