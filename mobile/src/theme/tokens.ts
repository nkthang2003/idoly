export const colors = {
  brand: {
    coralRose: '#D9335A',
    deepIndigo: '#2D2A6E',
    sunshine: '#FFC24B',
  },
  surface: {
    page: '#FFF9F3',
    content: '#FFFFFF',
    cardOnContent: '#FFF9F3', // PROPOSED mapping pending Figma inspection.
  },
  text: {
    primary: '#1E1B2E',
    secondary: '#636070',
    disabled: '#A4A2AC',
    onBrand: '#FFFFFF',
  },
  overlay: {
    dialog: 'rgba(30, 27, 46, 0.48)',
  },
} as const;

export const spacing = {
  micro: 4,
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 40,
  xxl: 48,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  full: 9999,
} as const;

export const border = {
  default: 1,
} as const;

export const dimensions = {
  touchTarget: 44,
  bottomTab: 56, // Accepted navigation shell; exact visual remains pending Figma.
  screenPadding: 16, // PROPOSED-SOURCE mobile value.
  profileCover: 120, // PROPOSED-SOURCE mobile value.
  communityCover: 96, // PROPOSED-SOURCE mobile value.
  avatar: 80, // PROPOSED-SOURCE mobile value.
  stickyTabs: 42,
  maxContentWidth: 680,
} as const;

export const fontFamilies = {
  displaySemiBold: 'PlusJakartaSans_600SemiBold',
  displayBold: 'PlusJakartaSans_700Bold',
  bodyRegular: 'BeVietnamPro_400Regular',
  bodyMedium: 'BeVietnamPro_500Medium',
  bodySemiBold: 'BeVietnamPro_600SemiBold',
} as const;

export const typeScale = {
  display: { fontSize: 20, lineHeight: 28 },
  heading: { fontSize: 18, lineHeight: 24 },
  headingSmall: { fontSize: 15, lineHeight: 20 },
  bodyLarge: { fontSize: 15, lineHeight: 22 },
  body: { fontSize: 14, lineHeight: 20 },
  bodySmall: { fontSize: 13, lineHeight: 18 },
  nav: { fontSize: 11, lineHeight: 14 },
  tab: { fontSize: 13, lineHeight: 18 },
  caption: { fontSize: 12, lineHeight: 16 },
} as const;

export const interaction = {
  // Semantic scaffold only. DEC-011/Figma must replace this visual value.
  pressedOpacity: 0.72,
} as const;
