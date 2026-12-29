import { DarkTheme, DefaultTheme, type Theme } from 'expo-router/react-navigation';
import { useColorScheme } from 'react-native';

import palette from './palette.json';

/** Raw colours, for native props that cannot take a className (icons, ripples, switches). */
export function useColors() {
  return palette[useColorScheme() === 'dark' ? 'dark' : 'light'];
}

function navTheme(base: Theme, colors: typeof palette.light): Theme {
  return {
    ...base,
    colors: {
      background: colors.background,
      border: colors.border,
      card: colors.background,
      notification: colors.accent,
      primary: colors.primary,
      text: colors.foreground,
    },
  };
}

export const NAV_THEME = {
  light: navTheme(DefaultTheme, palette.light),
  dark: navTheme(DarkTheme, palette.dark),
};
