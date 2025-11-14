/**
 * App Configuration
 * Environment-specific settings and API endpoints
 */

// Determine environment
const ENV = process.env.NODE_ENV || 'development';

interface Config {
  env: string;
  apiUrl: string;
  apifyApiKey?: string;
  openaiApiKey?: string;
  features: {
    enableScanning: boolean;
    enableSocial: boolean;
    enablePremium: boolean;
    enableAnalytics: boolean;
  };
}

const config: Record<string, Config> = {
  development: {
    env: 'development',
    apiUrl: 'http://localhost:3000/api',
    features: {
      enableScanning: true,
      enableSocial: true,
      enablePremium: true,
      enableAnalytics: false,
    },
  },
  staging: {
    env: 'staging',
    apiUrl: 'https://staging-api.fragdex.com/api',
    features: {
      enableScanning: true,
      enableSocial: true,
      enablePremium: true,
      enableAnalytics: true,
    },
  },
  production: {
    env: 'production',
    apiUrl: 'https://api.fragdex.com/api',
    features: {
      enableScanning: true,
      enableSocial: true,
      enablePremium: true,
      enableAnalytics: true,
    },
  },
};

export default config[ENV] || config.development;

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',

  // Scanning
  SCAN_BARCODE: '/scan/barcode',
  SCAN_IMAGE: '/scan/image',

  // Fragrances
  FRAGRANCES: '/fragrances',
  FRAGRANCE_DETAIL: (id: string) => `/fragrances/${id}`,
  ADD_FRAGRANCE: '/collection/add',
  UPDATE_FRAGRANCE: (id: string) => `/collection/${id}`,
  DELETE_FRAGRANCE: (id: string) => `/collection/${id}`,

  // Tags
  TAGS: '/tags',
  TAG_SUGGESTIONS: '/tags/suggestions',

  // Social
  FEED: '/feed',
  USER_PROFILE: (id: string) => `/users/${id}`,
  NOTES: '/notes',

  // Premium
  VERIFY_AUTHENTICITY: '/premium/verify',
  ANALYTICS: '/premium/analytics',

  // Recommendations
  RECOMMENDATIONS: '/recommendations',
} as const;
