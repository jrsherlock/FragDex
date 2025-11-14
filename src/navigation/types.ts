/**
 * Navigation Types
 * Type definitions for navigation params and routes
 */

import { NavigatorScreenParams } from '@react-navigation/native';
import { UserFragrance } from '../types';

// Root Stack (handles auth vs main app)
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// Auth Stack
export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  ScannerTab: undefined;
  PokeDexTab: NavigatorScreenParams<PokeDexStackParamList>;
  SocialTab: NavigatorScreenParams<SocialStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

// Home Stack
export type HomeStackParamList = {
  Home: undefined;
  FragranceDetail: { fragranceId: string };
  AddFragrance: undefined;
  EditFragrance: { fragranceId: string };
};

// PokeDex Stack
export type PokeDexStackParamList = {
  PokeDex: undefined;
  BrandCollection: { brandId: string; brandName: string };
};

// Social Stack
export type SocialStackParamList = {
  Feed: undefined;
  UserProfile: { userId: string };
  FragranceNotes: { fragranceId: string };
};

// Profile Stack
export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
  Achievements: undefined;
  Analytics: undefined;
  Premium: undefined;
};

// Declare global navigation types
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
