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
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';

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

/**
 * ThemeProvider component that wraps the root application.
 * It loads saved preferences on mount and updates the active theme.
 */
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeKey, setThemeKey] = useState<ThemeKey>('black');

  // Load saved theme from storage on initial mount
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('colorScheme');
        if (savedTheme && (savedTheme as ThemeKey) in THEMES) {
          setThemeKey(savedTheme as ThemeKey);
        }
      } catch (error) {
        console.error('Failed to load theme:', error);
      }
    };
    loadTheme();
  }, []);

  // Update state and save preference to AsyncStorage
  const setColors = async (newThemeKey: ThemeKey) => {
    if (THEMES[newThemeKey]) {
      setThemeKey(newThemeKey);
      try {
        await AsyncStorage.setItem('colorScheme', newThemeKey);
      } catch (error) {
        console.error('Failed to save theme:', error);
      }
    }
  };

  const theme = THEMES[themeKey];

  // Web only: color the page behind the iOS status bar and update theme-color.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.style.backgroundColor = theme.bg;
    document.body.style.backgroundColor = theme.bg;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme.bg);
  }, [theme.bg]);

  return (
    <ThemeContext.Provider value={{ theme, themeKey, setColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to consume the theme from any component
export const useTheme = () => useContext(ThemeContext);
