import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const THEMES = {
  black: { bg: '#000000', text: '#FFFFFF', barStyle: 'light-content' },
  white: { bg: '#FFFFFF', text: '#000000', barStyle: 'dark-content' },
  blue: { bg: '#6667AB', text: '#FFFFFF', barStyle: 'light-content' },
  green: { bg: '#90EE90', text: '#000000', barStyle: 'dark-content' },
  pink: { bg: '#FFB6C1', text: '#000000', barStyle: 'dark-content' },
  purple: { bg: '#CBC3E3', text: '#000000', barStyle: 'dark-content' },
  yellow: { bg: '#F5DF4D', text: '#000000', barStyle: 'dark-content' },
  red: { bg: '#BB2649', text: '#FFFFFF', barStyle: 'light-content' },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeKey, setThemeKey] = useState('black');
  
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('colorScheme');
        if (savedTheme && THEMES[savedTheme]) {
          setThemeKey(savedTheme);
        }
      } catch (error) {
        console.error('Failed to load theme:', error);
      }
    };
    loadTheme();
  }, []);

  const setColors = async (newThemeKey) => {
    if (THEMES[newThemeKey]) {
      setThemeKey(newThemeKey);
      try {
        await AsyncStorage.getItem('colorScheme');
        await AsyncStorage.setItem('colorScheme', newThemeKey);
      } catch (error) {
        console.error('Failed to save theme:', error);
      }
    }
  };

  const theme = THEMES[themeKey];

  return (
    <ThemeContext.Provider value={{ theme, themeKey, setColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);