/**
 * colorScripts.tsx
 * 
 * Manages the color themes across the application using React Context.
 * Why React Context?
 * Instead of passing color props manually to every single component ("prop drilling"),
 * React Context allows any component in the app to access the current theme via `useTheme()`.
 * 
 * Themes are also persisted to device storage using AsyncStorage so user preference
 * is remembered when the app is closed and reopened.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, View } from 'react-native';

// Union type of all supported color scheme names
export type ThemeKey = 'black' | 'white' | 'blue' | 'green' | 'pink' | 'purple' | 'yellow' | 'red';

// Defines the palette structure for each theme
export interface ThemeColors {
  bg: string;        // Main background color for the screen
  text: string;      // Primary text and icon color
  popupBg: string;   // Slightly adjusted background for menus and modal cards
  barStyle: 'light-content' | 'dark-content'; // Controls the mobile status bar text color
}

// 8 themes ported from the original CSS [data-theme="..."] rules
export const THEMES: Record<ThemeKey, ThemeColors> = {
  black: { bg: '#000000', text: '#FFFFFF', popupBg: '#1c1c1e', barStyle: 'light-content' },
  white: { bg: '#FFFFFF', text: '#000000', popupBg: '#f2f2f7', barStyle: 'dark-content' },
  blue: { bg: '#6667AB', text: '#FFFFFF', popupBg: '#7b7cb8', barStyle: 'light-content' },
  green: { bg: '#90EE90', text: '#000000', popupBg: '#a3f3a3', barStyle: 'dark-content' },
  pink: { bg: '#FFB6C1', text: '#000000', popupBg: '#ffc8d1', barStyle: 'dark-content' },
  purple: { bg: '#CBC3E3', text: '#000000', popupBg: '#d7d0ea', barStyle: 'dark-content' },
  yellow: { bg: '#F5DF4D', text: '#000000', popupBg: '#f7e56f', barStyle: 'dark-content' },
  red: { bg: '#BB2649', text: '#FFFFFF', popupBg: '#c93b5d', barStyle: 'light-content' },
};

interface ThemeContextType {
  theme: ThemeColors;
  themeKey: ThemeKey;
  setColors: (newThemeKey: ThemeKey) => Promise<void>;
}

// Default fallback context
const ThemeContext = createContext<ThemeContextType>({
  theme: THEMES.black,
  themeKey: 'black',
  setColors: async () => { },
});

// MAINTENANCE: iOS Safari may ignore setAttribute on an existing theme-color
// tag while an overlay is open. Replacing the tag forces it to re-read the color.
const applyWebThemeColor = (bg: string) => {
  document.documentElement.style.backgroundColor = bg;
  document.body.style.backgroundColor = bg;

  // Remove every existing tag (avoids duplicates), then add a fresh one.
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove());
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = bg;
  document.head.appendChild(meta);
};

// MAINTENANCE: must match STORAGE_KEY in +html.tsx.
const STORAGE_KEY = 'colorScheme';

// Type guard: true only for known theme names.
const isThemeKey = (value: unknown): value is ThemeKey =>
  typeof value === 'string' && value in THEMES;

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeKey, setThemeKey] = useState<ThemeKey>('black');
  // False until the saved theme is read. This is the missing `ready`.
  const [ready, setReady] = useState(false);

  // Load the saved theme once, then allow rendering.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled && isThemeKey(saved)) setThemeKey(saved);
      } catch (error) {
        console.error('Failed to load theme:', error);
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Update state first (instant UI), then persist.
  const setColors = useCallback(async (newThemeKey: ThemeKey) => {
    if (!isThemeKey(newThemeKey)) return;
    setThemeKey(newThemeKey);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, newThemeKey);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  }, []);

  const theme = THEMES[themeKey];

  // Web only: wait for `ready`, otherwise the default 'black' overwrites
  // the color set by the head script in +html.tsx.
  useEffect(() => {
    if (Platform.OS !== 'web' || !ready) return;
    applyWebThemeColor(theme.bg);
  }, [theme.bg, ready]);

  const value = useMemo(
    () => ({ theme, themeKey, setColors }),
    [theme, themeKey, setColors]
  );

  // MAINTENANCE: until the saved theme is read, render an empty View painted with
  // the CSS variable that the head script in +html.tsx set before first paint.
  // This avoids both a white flash and a flash of the default theme.
  // Native keeps plain black, because the splash screen covers that moment.
  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Platform.OS === 'web' ? 'var(--app-bg, #000000)' : '#000000',
        }}
      />
    );
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// Custom hook to consume the theme from any component
export const useTheme = () => useContext(ThemeContext);
