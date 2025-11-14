/**
 * FragDex Color Palette
 * Modern, sleek, premium aesthetic with deep blacks/grays and gold accents
 */

export const colors = {
  // Primary - Gold accent for premium feel
  primary: {
    50: '#FFF9E6',
    100: '#FFEEB8',
    200: '#FFE289',
    300: '#FFD65A',
    400: '#FFCA2B',
    500: '#D4AF37', // Main gold
    600: '#B8941F',
    700: '#8F7217',
    800: '#665210',
    900: '#3D3109',
  },

  // Secondary - Deep teal/jewel tone
  secondary: {
    50: '#E6F7F7',
    100: '#B8E8E8',
    200: '#89D9D9',
    300: '#5ACACA',
    400: '#2BBBBB',
    500: '#1A8F8F', // Main teal
    600: '#157272',
    700: '#105656',
    800: '#0B3939',
    900: '#061D1D',
  },

  // Neutrals - Deep blacks and grays
  neutral: {
    0: '#FFFFFF',
    50: '#F8F9FA',
    100: '#E9ECEF',
    200: '#DEE2E6',
    300: '#CED4DA',
    400: '#ADB5BD',
    500: '#6C757D',
    600: '#495057',
    700: '#343A40',
    800: '#212529',
    900: '#101214', // Near black
    950: '#0A0C0D', // Deepest black
  },

  // Semantic colors
  success: {
    light: '#D4EDDA',
    main: '#28A745',
    dark: '#1E7E34',
  },

  warning: {
    light: '#FFF3CD',
    main: '#FFC107',
    dark: '#D39E00',
  },

  error: {
    light: '#F8D7DA',
    main: '#DC3545',
    dark: '#BD2130',
  },

  info: {
    light: '#D1ECF1',
    main: '#17A2B8',
    dark: '#117A8B',
  },

  // Fragrance family colors (for visual coding)
  fragranceFamily: {
    floral: '#FFB3D9',
    citrus: '#FFE566',
    woody: '#8B6F47',
    oriental: '#CC6633',
    fresh: '#66CCCC',
    aromatic: '#99CC99',
    fruity: '#FF99CC',
    gourmand: '#CC9966',
    aquatic: '#6699CC',
    spicy: '#CC6666',
  },

  // Rarity colors (PokeDex style)
  rarity: {
    common: '#95A5A6',
    uncommon: '#3498DB',
    rare: '#9B59B6',
    legendary: '#F39C12',
  },

  // Background gradients
  gradients: {
    primary: ['#0A0C0D', '#212529'],
    card: ['#212529', '#343A40'],
    premium: ['#D4AF37', '#B8941F'],
  },
} as const;

// Theme variants
export const lightColors = {
  background: colors.neutral[50],
  surface: colors.neutral[0],
  surfaceVariant: colors.neutral[100],
  text: {
    primary: colors.neutral[900],
    secondary: colors.neutral[600],
    disabled: colors.neutral[400],
    inverse: colors.neutral[0],
  },
  border: colors.neutral[200],
  divider: colors.neutral[200],
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkColors = {
  background: colors.neutral[950],
  surface: colors.neutral[900],
  surfaceVariant: colors.neutral[800],
  text: {
    primary: colors.neutral[50],
    secondary: colors.neutral[300],
    disabled: colors.neutral[500],
    inverse: colors.neutral[900],
  },
  border: colors.neutral[700],
  divider: colors.neutral[800],
  shadow: 'rgba(0, 0, 0, 0.5)',
};

export type ColorTheme = typeof lightColors;
