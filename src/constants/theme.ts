export const darkColors = {
  // Original
  background: '#0a0a0a',
  surface: '#121228',
  card: '#171717',
  cardAlt: '#262626',
  text: '#fafafa',
  textMain: '#fafafa',
  textSecondary: '#a1a1a1',
  textMuted: '#6C6C80',
  textInverse: '#171717',
  accent: '#fafafa',
  accentLight: '#9F8FFF',
  teal: '#00D9A6',
  tealDark: '#00B88C',
  gradientStart: '#7B61FF',
  gradientEnd: '#00D9A6',
  gradientCardStart: '#262626',
  gradientCardEnd: '#0A0A0A',
  error: '#FF5A5A',
  success: '#00D9A6',
  warning: '#FFB800',
  border: '#262626',
  inputBg: 'rgba(38, 38, 38, 0.3)',
  tabBarBg: '#0A0A0A',
  tabBarActive: '#7B61FF',
  tabBarInactive: '#6C6C80',
  overlay: 'rgba(0, 0, 0, 0.5)',
  // New specific from Figma
  appBgGradientStart: '#fafafa0d',
  appBgGradientEnd: '#2626261a',
  tabListBg: '#262626',
  tabActiveBg: '#ffffff',
  transparent: 'transparent',
  bankCardStart: '#fed4b4',
  bankCardEnd: '#3bb9a1',
};

export const lightColors = {
  background: '#fafafa',
  surface: '#f0f0f0',
  card: '#ffffff',
  cardAlt: '#f8f8f8',
  text: '#171717',
  textMain: '#171717',
  textSecondary: '#666666',
  textMuted: '#8a8a8a',
  textInverse: '#fafafa',
  accent: '#171717',
  accentLight: '#6254c4',
  teal: '#00b88c',
  tealDark: '#008b6b',
  gradientStart: '#6b4dfa',
  gradientEnd: '#00b88c',
  gradientCardStart: '#e8e8e8',
  gradientCardEnd: '#dcdcdc',
  error: '#e63946',
  success: '#2a9d8f',
  warning: '#f4a261',
  border: '#e5e5e5',
  inputBg: 'rgba(0, 0, 0, 0.05)',
  tabBarBg: '#ffffff',
  tabBarActive: '#6b4dfa',
  tabBarInactive: '#999999',
  overlay: 'rgba(255, 255, 255, 0.5)',
  appBgGradientStart: '#0000000a',
  appBgGradientEnd: '#0000001a',
  tabListBg: '#e5e5e5',
  tabActiveBg: '#171717',
  transparent: 'transparent',
  bankCardStart: '#fed4b4',
  bankCardEnd: '#3bb9a1',
};

export type ColorPalette = typeof darkColors;

export const typography = {
  logo: {
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  h1: {
    fontFamily: 'Inter',
    fontSize: 24,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  h2: {
    fontFamily: 'Inter',
    fontSize: 18,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
    lineHeight: 24,
  },
  cardTitle: { fontFamily: 'Inter', fontSize: 20, fontWeight: '500' as const, letterSpacing: -0.45, lineHeight: 28 },
  body: { fontFamily: 'Inter', fontSize: 16, fontWeight: '400' as const, letterSpacing: -0.31, lineHeight: 24 },
  label: { fontFamily: 'Inter', fontSize: 14, fontWeight: '500' as const, letterSpacing: -0.15, lineHeight: 14 },
  buttonText: { fontFamily: 'Inter', fontSize: 14, fontWeight: '500' as const, letterSpacing: -0.15, lineHeight: 20 },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  // Figma
  cardSpacing: 16, // etc. handled via standard spacing
};

export const radius = {
  sm: 8,
  md: 12,
  card: 14,
  logo: 16,
  full: 999,
};

export const borders = {
  thin: 0.53, // From Figma
  default: 1,
};
