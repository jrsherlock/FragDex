/**
 * FragDex Theme
 * Consolidated theme with colors, typography, spacing, and utilities
 */

import { colors, lightColors, darkColors, ColorTheme } from './colors';
import { fontFamilies, fontWeights, fontSizes, lineHeights, textVariants, TextVariant } from './typography';
import { spacing, borderRadius, borderWidth, shadows, layout, zIndex, opacity, duration, easing } from './spacing';

export type ThemeMode = 'light' | 'dark';

export interface Theme {
  mode: ThemeMode;
  colors: typeof colors;
  theme: ColorTheme;
  fonts: typeof fontFamilies;
  fontWeights: typeof fontWeights;
  fontSizes: typeof fontSizes;
  lineHeights: typeof lineHeights;
  textVariants: typeof textVariants;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  borderWidth: typeof borderWidth;
  shadows: typeof shadows;
  layout: typeof layout;
  zIndex: typeof zIndex;
  opacity: typeof opacity;
  duration: typeof duration;
  easing: typeof easing;
}

export const createTheme = (mode: ThemeMode = 'dark'): Theme => ({
  mode,
  colors,
  theme: mode === 'dark' ? darkColors : lightColors,
  fonts: fontFamilies,
  fontWeights,
  fontSizes,
  lineHeights,
  textVariants,
  spacing,
  borderRadius,
  borderWidth,
  shadows,
  layout,
  zIndex,
  opacity,
  duration,
  easing,
});

// Default theme (dark mode for premium feel)
export const defaultTheme = createTheme('dark');

// Export all theme tokens
export {
  colors,
  lightColors,
  darkColors,
  fontFamilies,
  fontWeights,
  fontSizes,
  lineHeights,
  textVariants,
  spacing,
  borderRadius,
  borderWidth,
  shadows,
  layout,
  zIndex,
  opacity,
  duration,
  easing,
};

export type { ColorTheme, TextVariant };
