/**
 * FragDex Spacing System
 * Consistent spacing scale for layouts, padding, margins
 */

// Base unit: 4px
const BASE_UNIT = 4;

export const spacing = {
  xs: BASE_UNIT, // 4px
  sm: BASE_UNIT * 2, // 8px
  md: BASE_UNIT * 3, // 12px
  lg: BASE_UNIT * 4, // 16px
  xl: BASE_UNIT * 5, // 20px
  '2xl': BASE_UNIT * 6, // 24px
  '3xl': BASE_UNIT * 8, // 32px
  '4xl': BASE_UNIT * 10, // 40px
  '5xl': BASE_UNIT * 12, // 48px
  '6xl': BASE_UNIT * 16, // 64px
} as const;

// Border radius
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

// Border widths
export const borderWidth = {
  hairline: 0.5,
  thin: 1,
  medium: 2,
  thick: 4,
} as const;

// Shadows (elevation)
export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  '2xl': {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 16,
  },
} as const;

// Layout dimensions
export const layout = {
  // Screen padding
  screenPadding: spacing.lg,
  screenPaddingHorizontal: spacing.lg,
  screenPaddingVertical: spacing.xl,

  // Card dimensions
  cardPadding: spacing.lg,
  cardGap: spacing.md,

  // Grid
  gridGap: spacing.md,
  gridColumns: {
    phone: 2,
    tablet: 3,
    desktop: 4,
  },

  // List
  listItemPadding: spacing.lg,
  listItemGap: spacing.sm,

  // Header
  headerHeight: 56,
  headerPadding: spacing.lg,

  // Bottom tab bar
  tabBarHeight: 64,
  tabBarPadding: spacing.sm,

  // Safe area
  safeAreaPadding: spacing.md,

  // Icon sizes
  iconSize: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 48,
  },

  // Avatar sizes
  avatarSize: {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 56,
    xl: 80,
  },

  // Button heights
  buttonHeight: {
    sm: 32,
    md: 44,
    lg: 56,
  },

  // Input heights
  inputHeight: {
    sm: 36,
    md: 44,
    lg: 52,
  },
} as const;

// Z-index layers
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  popover: 50,
  toast: 60,
  tooltip: 70,
} as const;

// Opacity levels
export const opacity = {
  disabled: 0.4,
  hover: 0.08,
  pressed: 0.16,
  dragged: 0.24,
  backdrop: 0.5,
  loading: 0.6,
} as const;

// Animation durations (ms)
export const duration = {
  instant: 0,
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
} as const;

// Animation easings
export const easing = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const;
