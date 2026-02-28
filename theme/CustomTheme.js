import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const customDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#6366f1',
    secondary: '#8b5cf6',
    tertiary: '#ec4899',
    background: '#0f172a',
    surface: '#1e293b',
    surfaceVariant: '#334155',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onTertiary: '#ffffff',
    onBackground: '#f1f5f9',
    onSurface: '#f1f5f9',
    onSurfaceVariant: '#cbd5e1',
    outline: '#475569',
    outlineVariant: '#334155',
    error: '#ef4444',
    onError: '#ffffff',
  },
};

export const customLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366f1',
    secondary: '#8b5cf6',
    tertiary: '#ec4899',
    background: '#ffffff',
    surface: '#f8fafc',
    surfaceVariant: '#f1f5f9',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onTertiary: '#ffffff',
    onBackground: '#0f172a',
    onSurface: '#0f172a',
    onSurfaceVariant: '#475569',
    outline: '#94a3b8',
    outlineVariant: '#e2e8f0',
    error: '#ef4444',
    onError: '#ffffff',
  },
};
