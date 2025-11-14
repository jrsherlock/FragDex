/**
 * Authentication Store (Zustand)
 * Manages user authentication state and actions
 */

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

const AUTH_TOKEN_KEY = '@fragdex:auth_token';
const USER_DATA_KEY = '@fragdex:user_data';

interface AuthStore {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  // Initial state
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // Setters
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setToken: (token) => set({ token }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  // Login action (placeholder - will connect to API)
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });

    try {
      // TODO: Replace with actual API call
      console.log('Login attempt:', email);

      // Mock response for now
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser: User = {
        id: '1',
        email,
        username: email.split('@')[0],
        subscriptionTier: 'free',
        stats: {
          totalFragrances: 0,
          ownedFragrances: 0,
          wishlistCount: 0,
          totalScans: 0,
          totalWears: 0,
          uniqueBrands: 0,
          uniqueFamilies: 0,
          achievements: [],
        },
        following: [],
        followers: [],
        isPrivate: false,
        preferences: {
          theme: 'auto',
          defaultView: 'grid',
          notifications: {
            newFollower: true,
            noteLikes: true,
            recommendations: true,
            priceDrops: true,
          },
          defaultNoteVisibility: 'public',
          showCollectionStats: true,
          aiTagSuggestionsEnabled: true,
          autoEnrichData: true,
        },
        createdAt: new Date(),
      };

      const mockToken = 'mock_token_' + Date.now();

      // Store credentials
      await AsyncStorage.setItem(AUTH_TOKEN_KEY, mockToken);
      await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(mockUser));

      set({
        user: mockUser,
        token: mockToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Login failed',
        isLoading: false,
      });
    }
  },

  // Register action (placeholder)
  register: async (email: string, password: string, username: string) => {
    set({ isLoading: true, error: null });

    try {
      // TODO: Replace with actual API call
      console.log('Register attempt:', email, username);

      // Mock registration
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // After registration, auto-login
      await get().login(email, password);
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Registration failed',
        isLoading: false,
      });
    }
  },

  // Logout action
  logout: async () => {
    try {
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
      await AsyncStorage.removeItem(USER_DATA_KEY);

      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  // Restore session from storage
  restoreSession: async () => {
    set({ isLoading: true });

    try {
      const [token, userData] = await Promise.all([
        AsyncStorage.getItem(AUTH_TOKEN_KEY),
        AsyncStorage.getItem(USER_DATA_KEY),
      ]);

      if (token && userData) {
        const user = JSON.parse(userData) as User;
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Session restore error:', error);
      set({ isLoading: false });
    }
  },

  // Update user data
  updateUser: (updates) => {
    const currentUser = get().user;
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...updates };
    set({ user: updatedUser });

    // Persist to storage
    AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(updatedUser)).catch(console.error);
  },
}));
