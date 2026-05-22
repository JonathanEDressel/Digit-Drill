// ─── Colors ────────────────────────────────────────────────────────────────────
export const colors = {
  // Backgrounds
  bg: '#0A0A12',
  surface: '#111120',
  card: '#191928',
  cardElevated: '#222235',
  border: '#2C2C40',
  borderLight: '#3C3C54',

  // Brand — purple
  primary: '#7B6FFF',
  primaryLight: '#9B91FF',
  primaryDark: '#5A4FCC',
  primarySubtle: 'rgba(123,111,255,0.15)',

  // Semantic
  success: '#4ECFA3',
  successSubtle: 'rgba(78,207,163,0.15)',
  error: '#FF5757',
  errorSubtle: 'rgba(255,87,87,0.15)',
  warning: '#FFD166',
  warningSubtle: 'rgba(255,209,102,0.15)',
  info: '#4EA8FF',
  infoSubtle: 'rgba(78,168,255,0.15)',

  // Gamification
  xp: '#FFD166',
  streak: '#FF9F43',
  gold: '#FFB534',
  premium: '#FFB534',
  premiumSubtle: 'rgba(255,181,52,0.15)',

  // Text
  text: '#F2F2FF',
  textSecondary: '#8888A8',
  textMuted: '#555570',
  textDisabled: '#44445A',

  // Per-operation accent colours
  opAdd: '#4ECFA3',
  opSub: '#FF7B7B',
  opMult: '#7B6FFF',
  opDiv: '#4EA8FF',
  opSq: '#FFB534',
  opCube: '#FF9F43',
  opSqrt: '#4ECFA3',
  opExp: '#FF7B7B',
  opPemdas: '#C87BFF',
  opFrac: '#FFD166',
  opDec: '#4EA8FF',
  opPct: '#FF9F43',

  // Overlays
  overlay: 'rgba(0,0,0,0.72)',
  overlayLight: 'rgba(0,0,0,0.4)',
} as const;

// ─── Spacing ───────────────────────────────────────────────────────────────────
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// ─── Border radius ─────────────────────────────────────────────────────────────
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

// ─── Typography ────────────────────────────────────────────────────────────────
export const typography = {
  // Huge display numbers used on the drill question screen
  questionLg: {
    fontSize: 72,
    fontWeight: '800' as const,
    letterSpacing: -2,
    fontVariant: ['tabular-nums'] as const,
    color: colors.text,
  },
  questionMd: {
    fontSize: 48,
    fontWeight: '700' as const,
    letterSpacing: -1,
    fontVariant: ['tabular-nums'] as const,
    color: colors.text,
  },
  displaySm: {
    fontSize: 36,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    color: colors.text,
  },
  h1: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 22, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 18, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, fontWeight: '400' as const, color: colors.text },
  bodySecondary: { fontSize: 15, fontWeight: '400' as const, color: colors.textSecondary },
  bodySm: { fontSize: 14, fontWeight: '400' as const, color: colors.textSecondary },
  label: {
    fontSize: 12,
    fontWeight: '600' as const,
    letterSpacing: 0.8,
    textTransform: 'uppercase' as const,
    color: colors.textMuted,
  },
  caption: { fontSize: 12, fontWeight: '400' as const, color: colors.textMuted },
  number: {
    fontSize: 24,
    fontWeight: '700' as const,
    fontVariant: ['tabular-nums'] as const,
    color: colors.text,
  },
} as const;

// ─── Shadows ───────────────────────────────────────────────────────────────────
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;
