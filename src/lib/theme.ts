import { DefaultTheme, type Theme } from 'expo-router/react-navigation';

import palette from './palette.json';

/** Raw colours, for native props that cannot take a className (icons, ripples, switches). */
export function useColors() {
  return palette;
}

/** White for everyone, whatever the phone is set to. */
export const NAV_THEME: Theme = {
  ...DefaultTheme,
  colors: {
    background: palette.background,
    border: palette.border,
    card: palette.background,
    notification: palette.accent,
    primary: palette.primary,
    text: palette.foreground,
  },
};
