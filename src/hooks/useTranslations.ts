import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import { useState } from 'react';
import { Lang, translations } from '../data/translations';

const getPreferredLanguage = (): Lang => {
  const locale = Localization.getLocales()[0]?.languageCode ?? 'en';
  return locale === 'pt' ? 'pt-BR' : 'en';
};

export function useTranslations() {
  const [lang, setLang] = useState<Lang>(getPreferredLanguage());
  const t = translations[lang];

  const toggleLanguage = () => {
    setLang(prev => {
      const next = prev === 'pt-BR' ? 'en' : 'pt-BR';
      AsyncStorage.setItem('lang', next);
      return next;
    });
  };

  const loadLang = async () => {
    const saved = await AsyncStorage.getItem('lang');
    if (saved === 'en' || saved === 'pt-BR') setLang(saved);
  };

  return { lang, t, toggleLanguage, loadLang };
}