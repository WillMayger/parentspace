import type { ViewStyle } from 'react-native';

export const colors = {
  background: {
    app: '#f6f7fb',
    map: '#e5e7eb',
    subtle: '#f8fafc',
  },
  border: {
    subtle: '#e2e8f0',
    overlay: 'rgba(148, 163, 184, 0.18)',
  },
  surface: {
    elevated: '#ffffff',
    overlay: 'rgba(255, 255, 255, 0.94)',
    overlayStrong: 'rgba(255, 255, 255, 0.98)',
    muted: '#eef2f7',
    mutedAlt: '#edf2f7',
    chip: '#f8fafc',
    info: '#eef2ff',
  },
  text: {
    primary: '#0f172a',
    secondary: '#475569',
    muted: '#64748b',
    tertiary: '#334155',
    inverse: '#ffffff',
    accent: '#2563eb',
    accentDark: '#1e293b',
    success: '#166534',
  },
  track: '#e2e8f0',
};

export const status = {
  good: {
    fill: '#16a34a',
    text: '#ffffff',
    strongText: '#166534',
    mutedBackground: '#dcfce7',
  },
  mixed: {
    fill: '#f59e0b',
    text: '#111827',
    strongText: '#92400e',
    mutedBackground: '#fef3c7',
  },
  bad: {
    fill: '#dc2626',
    text: '#ffffff',
    strongText: '#991b1b',
    mutedBackground: '#fee2e2',
  },
} as const;

export const radii = {
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 22,
  sheet: 28,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 18,
  xxl: 20,
  screen: 24,
};

export const shadows = {
  card: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  } satisfies ViewStyle,
  hero: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 5,
  } satisfies ViewStyle,
  overlay: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 6,
  } satisfies ViewStyle,
  sheet: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: -8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 14,
  } satisfies ViewStyle,
  marker: {
    shadowColor: colors.text.primary,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  } satisfies ViewStyle,
};

export const opacity = {
  pressed: 0.84,
  pressedSoft: 0.82,
};
