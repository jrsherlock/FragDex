/**
 * FragDex Typography System
 * Clean sans-serif (primary) with elegant serif for fragrance names
 */

import { Platform } from 'react-native';

// Font families
export const fontFamilies = {
  // Primary: Clean sans-serif for UI
  primary: {
    regular: Platform.select({
      ios: 'System',
      android: 'Roboto',
      default: 'System',
    }),
    medium: Platform.select({
      ios: 'System',
      android: 'Roboto-Medium',
      default: 'System',
    }),
    semibold: Platform.select({
      ios: 'System',
      android: 'Roboto-Medium',
      default: 'System',
    }),
    bold: Platform.select({
      ios: 'System',
      android: 'Roboto-Bold',
      default: 'System',
    }),
  },

  // Serif: Elegant font for fragrance names
  serif: {
    regular: Platform.select({
      ios: 'Georgia',
      android: 'serif',
      default: 'serif',
    }),
    italic: Platform.select({
      ios: 'Georgia-Italic',
      android: 'serif',
      default: 'serif',
    }),
    bold: Platform.select({
      ios: 'Georgia-Bold',
      android: 'serif',
      default: 'serif',
    }),
  },

  // Monospace: For codes and technical info
  mono: {
    regular: Platform.select({
      ios: 'Courier',
      android: 'monospace',
      default: 'monospace',
    }),
  },
} as const;

// Font weights
export const fontWeights = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// Font sizes
export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
} as const;

// Line heights
export const lineHeights = {
  tight: 1.2,
  normal: 1.5,
  relaxed: 1.75,
  loose: 2,
} as const;

// Text variants (complete typography styles)
export const textVariants = {
  // Headings
  h1: {
    fontFamily: fontFamilies.primary.bold,
    fontSize: fontSizes['4xl'],
    lineHeight: fontSizes['4xl'] * lineHeights.tight,
    fontWeight: fontWeights.bold,
  },
  h2: {
    fontFamily: fontFamilies.primary.bold,
    fontSize: fontSizes['3xl'],
    lineHeight: fontSizes['3xl'] * lineHeights.tight,
    fontWeight: fontWeights.bold,
  },
  h3: {
    fontFamily: fontFamilies.primary.semibold,
    fontSize: fontSizes['2xl'],
    lineHeight: fontSizes['2xl'] * lineHeights.tight,
    fontWeight: fontWeights.semibold,
  },
  h4: {
    fontFamily: fontFamilies.primary.semibold,
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * lineHeights.normal,
    fontWeight: fontWeights.semibold,
  },
  h5: {
    fontFamily: fontFamilies.primary.medium,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.normal,
    fontWeight: fontWeights.medium,
  },

  // Body text
  bodyLarge: {
    fontFamily: fontFamilies.primary.regular,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },
  body: {
    fontFamily: fontFamilies.primary.regular,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },
  bodySmall: {
    fontFamily: fontFamilies.primary.regular,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },

  // Special: Fragrance names (elegant serif)
  fragranceName: {
    fontFamily: fontFamilies.serif.bold,
    fontSize: fontSizes['2xl'],
    lineHeight: fontSizes['2xl'] * lineHeights.tight,
    fontWeight: fontWeights.bold,
  },
  fragranceNameSmall: {
    fontFamily: fontFamilies.serif.regular,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },

  // Labels and captions
  label: {
    fontFamily: fontFamilies.primary.medium,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.5,
  },
  caption: {
    fontFamily: fontFamilies.primary.regular,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },
  overline: {
    fontFamily: fontFamilies.primary.semibold,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    fontWeight: fontWeights.semibold,
    textTransform: 'uppercase' as const,
    letterSpacing: 1.5,
  },

  // Buttons
  button: {
    fontFamily: fontFamilies.primary.semibold,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.tight,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.5,
  },
  buttonSmall: {
    fontFamily: fontFamilies.primary.semibold,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.tight,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.5,
  },

  // Technical
  code: {
    fontFamily: fontFamilies.mono.regular,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    fontWeight: fontWeights.regular,
  },
} as const;

export type TextVariant = keyof typeof textVariants;
