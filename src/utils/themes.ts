'use client';

export interface MonthTheme {
  name: string;
  primary: string;
  primaryHover: string;
  primaryLight: string;
  accent: string;
  accentLight: string;
  gradient: string;
  waveColor: string;
  headerBg: string;
  textPrimary: string;
  textSecondary: string;
}

// Season-based themes for each month
export const MONTH_THEMES: Record<number, MonthTheme> = {
  // January - Winter Ice Blue
  0: {
    name: 'Winter Frost',
    primary: '#3B82F6',
    primaryHover: '#2563EB',
    primaryLight: '#DBEAFE',
    accent: '#06B6D4',
    accentLight: '#CFFAFE',
    gradient: 'from-blue-600 to-cyan-500',
    waveColor: '#3B82F6',
    headerBg: 'bg-gradient-to-r from-blue-600 to-cyan-500',
    textPrimary: 'text-blue-600',
    textSecondary: 'text-cyan-600',
  },
  // February - Valentine Red/Pink
  1: {
    name: 'Valentine',
    primary: '#EC4899',
    primaryHover: '#DB2777',
    primaryLight: '#FCE7F3',
    accent: '#F43F5E',
    accentLight: '#FFE4E6',
    gradient: 'from-pink-500 to-rose-500',
    waveColor: '#EC4899',
    headerBg: 'bg-gradient-to-r from-pink-500 to-rose-500',
    textPrimary: 'text-pink-600',
    textSecondary: 'text-rose-500',
  },
  // March - Spring Green
  2: {
    name: 'Spring Awakening',
    primary: '#22C55E',
    primaryHover: '#16A34A',
    primaryLight: '#DCFCE7',
    accent: '#84CC16',
    accentLight: '#ECFCCB',
    gradient: 'from-green-500 to-lime-500',
    waveColor: '#22C55E',
    headerBg: 'bg-gradient-to-r from-green-500 to-lime-500',
    textPrimary: 'text-green-600',
    textSecondary: 'text-lime-600',
  },
  // April - Fresh Teal
  3: {
    name: 'April Showers',
    primary: '#14B8A6',
    primaryHover: '#0D9488',
    primaryLight: '#CCFBF1',
    accent: '#06B6D4',
    accentLight: '#CFFAFE',
    gradient: 'from-teal-500 to-cyan-500',
    waveColor: '#14B8A6',
    headerBg: 'bg-gradient-to-r from-teal-500 to-cyan-500',
    textPrimary: 'text-teal-600',
    textSecondary: 'text-cyan-600',
  },
  // May - Blooming Purple/Pink
  4: {
    name: 'May Flowers',
    primary: '#A855F7',
    primaryHover: '#9333EA',
    primaryLight: '#F3E8FF',
    accent: '#EC4899',
    accentLight: '#FCE7F3',
    gradient: 'from-purple-500 to-pink-500',
    waveColor: '#A855F7',
    headerBg: 'bg-gradient-to-r from-purple-500 to-pink-500',
    textPrimary: 'text-purple-600',
    textSecondary: 'text-pink-500',
  },
  // June - Summer Yellow/Orange
  5: {
    name: 'Summer Sun',
    primary: '#F59E0B',
    primaryHover: '#D97706',
    primaryLight: '#FEF3C7',
    accent: '#F97316',
    accentLight: '#FFEDD5',
    gradient: 'from-amber-500 to-orange-500',
    waveColor: '#F59E0B',
    headerBg: 'bg-gradient-to-r from-amber-500 to-orange-500',
    textPrimary: 'text-amber-600',
    textSecondary: 'text-orange-500',
  },
  // July - Ocean Blue
  6: {
    name: 'Ocean Breeze',
    primary: '#0EA5E9',
    primaryHover: '#0284C7',
    primaryLight: '#E0F2FE',
    accent: '#06B6D4',
    accentLight: '#CFFAFE',
    gradient: 'from-sky-500 to-cyan-500',
    waveColor: '#0EA5E9',
    headerBg: 'bg-gradient-to-r from-sky-500 to-cyan-500',
    textPrimary: 'text-sky-600',
    textSecondary: 'text-cyan-600',
  },
  // August - Warm Sunset
  7: {
    name: 'August Heat',
    primary: '#EF4444',
    primaryHover: '#DC2626',
    primaryLight: '#FEE2E2',
    accent: '#F97316',
    accentLight: '#FFEDD5',
    gradient: 'from-red-500 to-orange-500',
    waveColor: '#EF4444',
    headerBg: 'bg-gradient-to-r from-red-500 to-orange-500',
    textPrimary: 'text-red-600',
    textSecondary: 'text-orange-500',
  },
  // September - Early Autumn Gold
  8: {
    name: 'Golden Harvest',
    primary: '#D97706',
    primaryHover: '#B45309',
    primaryLight: '#FEF3C7',
    accent: '#CA8A04',
    accentLight: '#FEF9C3',
    gradient: 'from-amber-600 to-yellow-500',
    waveColor: '#D97706',
    headerBg: 'bg-gradient-to-r from-amber-600 to-yellow-500',
    textPrimary: 'text-amber-700',
    textSecondary: 'text-yellow-600',
  },
  // October - Halloween Orange/Purple
  9: {
    name: 'Spooky Season',
    primary: '#EA580C',
    primaryHover: '#C2410C',
    primaryLight: '#FFEDD5',
    accent: '#7C3AED',
    accentLight: '#EDE9FE',
    gradient: 'from-orange-600 to-violet-600',
    waveColor: '#EA580C',
    headerBg: 'bg-gradient-to-r from-orange-600 to-violet-600',
    textPrimary: 'text-orange-600',
    textSecondary: 'text-violet-600',
  },
  // November - Autumn Brown/Orange
  10: {
    name: 'Autumn Leaves',
    primary: '#92400E',
    primaryHover: '#78350F',
    primaryLight: '#FDE68A',
    accent: '#B45309',
    accentLight: '#FEF3C7',
    gradient: 'from-amber-700 to-orange-600',
    waveColor: '#92400E',
    headerBg: 'bg-gradient-to-r from-amber-700 to-orange-600',
    textPrimary: 'text-amber-800',
    textSecondary: 'text-orange-700',
  },
  // December - Holiday Red/Green
  11: {
    name: 'Winter Wonderland',
    primary: '#DC2626',
    primaryHover: '#B91C1C',
    primaryLight: '#FEE2E2',
    accent: '#16A34A',
    accentLight: '#DCFCE7',
    gradient: 'from-red-600 to-green-600',
    waveColor: '#DC2626',
    headerBg: 'bg-gradient-to-r from-red-600 to-green-600',
    textPrimary: 'text-red-600',
    textSecondary: 'text-green-600',
  },
};

export function getThemeForMonth(month: number): MonthTheme {
  return MONTH_THEMES[month] || MONTH_THEMES[0];
}

// CSS variable names for dynamic theming
export function getThemeCSSVars(theme: MonthTheme): Record<string, string> {
  return {
    '--theme-primary': theme.primary,
    '--theme-primary-hover': theme.primaryHover,
    '--theme-primary-light': theme.primaryLight,
    '--theme-accent': theme.accent,
    '--theme-accent-light': theme.accentLight,
    '--theme-wave': theme.waveColor,
  };
}
