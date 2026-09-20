import AsyncStorage from '@react-native-async-storage/async-storage';
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { DARK_COLORS } from '../data/colors';

export function useTheme() {
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [textColor, setTextColor] = useState('#000000');
  const [statusBarStyle, setStatusBarStyle] = useState<'dark-content' | 'light-content'>('dark-content');

  const applyColor = (hex: string) => {
    setBgColor(hex);
    const isDark = DARK_COLORS.includes(hex);
    setTextColor(isDark ? '#FFFFFF' : '#000000');
    setStatusBarStyle(isDark ? 'light-content' : 'dark-content');
    AsyncStorage.setItem('bgColor', hex);

    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      let metaTag = document.querySelector('meta[name="theme-color"]');
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute('name', 'theme-color');
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', hex);
    }
  };

  const loadColor = async () => {
    const saved = await AsyncStorage.getItem('bgColor');
    if (saved) applyColor(saved);
  };

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    NavigationBar.setStyle(textColor === '#FFFFFF' ? 'light' : 'dark');
  }, [textColor]);

  return { bgColor, textColor, statusBarStyle, applyColor, loadColor };
}