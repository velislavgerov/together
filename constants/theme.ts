export const Colors = {
  primary: '#E8836B',
  primaryLight: '#F2A88F',
  primaryDark: '#C96A52',
  secondary: '#7BAE8B',
  secondaryLight: '#A0C8AD',
  secondaryDark: '#5C8F6C',
  background: '#FDF8F5',
  backgroundSecondary: '#F5EDE8',
  card: '#FFFFFF',
  text: '#2D2420',
  textSecondary: '#7A6560',
  textMuted: '#B0948E',
  border: '#EDE0DA',
  accent: '#E8B84B',
  accentLight: '#F2D080',
  error: '#E05C5C',
  success: '#5CAD7A',
  overlay: 'rgba(45, 36, 32, 0.4)',
  white: '#FFFFFF',
  black: '#000000',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const Typography = {
  hero: { fontSize: 32, fontWeight: '700' as const, letterSpacing: -0.5 },
  h1: { fontSize: 26, fontWeight: '700' as const, letterSpacing: -0.3 },
  h2: { fontSize: 22, fontWeight: '600' as const, letterSpacing: -0.2 },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyMedium: { fontSize: 15, fontWeight: '500' as const },
  small: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  smallMedium: { fontSize: 13, fontWeight: '500' as const },
  caption: { fontSize: 11, fontWeight: '400' as const, letterSpacing: 0.3 },
};
