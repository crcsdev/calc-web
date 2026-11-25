/**
 * colorProvider.tsx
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

// MAINTENANCE: iOS Safari may ignore updates to theme-color while a fixed
// overlay is open. Setting document/body/root background colors and updating
// the meta tag content dynamically, alongside dispatching a resize event,
// forces WebKit to re-sample the top viewport chrome color.
const applyWebThemeColor = (bg: string) => {
  if (typeof document === 'undefined') return;

  document.documentElement.style.setProperty('--app-bg', bg);
  document.documentElement.style.backgroundColor = bg;
  if (document.body) {
    document.body.style.backgroundColor = bg;
  }

  const root = document.getElementById('root');
  if (root) {
    root.style.backgroundColor = bg;
  }

  // Update or create meta[name="theme-color"]
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', bg);

  // Force WebKit/Safari to re-sample viewport colors
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('resize'));
  }
};

// STORAGE_KEY used across AsyncStorage and web localStorage.
const STORAGE_KEY = 'colorScheme';

// Type guard: true only for known theme names.
const isThemeKey = (value: unknown): value is ThemeKey =>
  typeof value === 'string' && value in THEMES;

// Synchronously read saved theme on Web to avoid flashing default black.
const getInitialThemeKey = (): ThemeKey => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isThemeKey(saved)) return saved;
    } catch {
      // localStorage may be unavailable/restricted
    }
  }
  return 'black';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeKey, setThemeKey] = useState<ThemeKey>(getInitialThemeKey);
  // On Web, initial theme is loaded synchronously from localStorage, so ready is immediately true.
  const [ready, setReady] = useState(() => Platform.OS === 'web');

  // Load the saved theme for native devices (or fallback).
  useEffect(() => {
    if (Platform.OS === 'web') {
      applyWebThemeColor(THEMES[themeKey].bg);
      return;
    }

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

  // Update state first (instant UI), then persist to localStorage (web) and AsyncStorage.
  const setColors = useCallback(async (newThemeKey: ThemeKey) => {
    if (!isThemeKey(newThemeKey)) return;
    setThemeKey(newThemeKey);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, newThemeKey);
      } catch {
        // ignore
      }
    }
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
