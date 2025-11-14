/**
 * User and Authentication Type Definitions
 */

export type SubscriptionTier = 'free' | 'premium';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  bio?: string;

  // Subscription
  subscriptionTier: SubscriptionTier;
  subscriptionExpiresAt?: Date;

  // Stats
  stats: UserStats;

  // Social
  following: string[]; // User IDs
  followers: string[]; // User IDs
  isPrivate: boolean;

  // Preferences
  preferences: UserPreferences;

  // Metadata
  createdAt: Date;
  lastLoginAt?: Date;
}

export interface UserStats {
  totalFragrances: number;
  ownedFragrances: number;
  wishlistCount: number;
  totalScans: number;
  totalWears: number;
  collectionValue?: number; // Estimated total value
  uniqueBrands: number;
  uniqueFamilies: number;
  averageRating?: number;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  type: 'collection_milestone' | 'scan_count' | 'social' | 'variety' | 'special';
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  progress?: number; // 0-100 for in-progress achievements
  target?: number;
}

export interface UserPreferences {
  // Display
  theme: 'light' | 'dark' | 'auto';
  defaultView: 'grid' | 'list';

  // Notifications
  notifications: {
    newFollower: boolean;
    noteLikes: boolean;
    recommendations: boolean;
    priceDrops: boolean;
  };

  // Privacy
  defaultNoteVisibility: 'public' | 'friends' | 'private';
  showCollectionStats: boolean;

  // Features
  aiTagSuggestionsEnabled: boolean;
  autoEnrichData: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
