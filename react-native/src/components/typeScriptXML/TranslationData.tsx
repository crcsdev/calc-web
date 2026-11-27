/**
 * translationData.tsx
 * 
 * Manages internationalization (i18n) for the application.
 * Provides translated strings for English ('en') and Portuguese ('pt-BR').
 * 
 * Features:
 * 1. Automatic locale detection based on the user's device system language.
 * 2. Persistent storage via AsyncStorage so the user's manual language choice is remembered.
 * 3. Simple `t(key)` helper function to retrieve the current translation.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'pt-BR';

export const translations = {
  en: {
    meta_title: "CALC | Minimalist Calculator",
    meta_description: "CALC is a free calculator. Simple, fast and easy to use.",
    brand_name: "CALC",
    history: "History",
    clear_history: "Clear History",
    history_empty: "No calculations yet",
    menu_colors: "Colors",
    header_return: "Return",
    menu_privacy: "Privacy Policy",
    menu_terms: "Terms of Use",
    colors_header: "Colors",
    color_white: "White",
    color_black: "Black",
    color_blue: "Blue",
    color_green: "Green",
    color_pink: "Pink",
    color_purple: "Purple",
    color_yellow: "Yellow",
    color_red: "Red",
    aria_all_clear: "Clear all",
    aria_clear: "Clear",
    aria_menu: "Open menu",
    aria_history: "Open history",
    aria_lang_toggle: "Switch language",
  },

  "pt-BR": {
    meta_title: "CALC | Calculadora Minimalista",
    meta_description: "CALC é uma calculadora gratuita. Simples, rápida e fácil de usar.",
    brand_name: "CALC",
    history: "Histórico",
    clear_history: "Limpar Histórico",
    history_empty: "Nenhum cálculo ainda",
    menu_colors: "Cores",
    header_return: "Retornar",
    menu_privacy: "Política de Privacidade",
    menu_terms: "Termos de Uso",
    colors_header: "Cores",
    color_white: "Branco",
    color_black: "Preto",
    color_blue: "Azul",
    color_green: "Verde",
    color_pink: "Rosa",
    color_purple: "Roxo",
    color_yellow: "Amarelo",
    color_red: "Vermelho",
    aria_all_clear: "Limpar tudo",
    aria_clear: "Limpar",
    aria_menu: "Abrir menu",
    aria_history: "Abrir histórico",
    aria_lang_toggle: "Trocar idioma",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => Promise<void>;
  setLanguage: (newLang: Language) => Promise<void>;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLanguage: async () => {},
  setLanguage: async () => {},
  t: (key: TranslationKey) => translations.en[key] ?? key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>('pt-BR');

  // Load language from storage or detect system language
  useEffect(() => {
    const loadLang = async () => {
      try {
        const savedLang = await AsyncStorage.getItem('lang');
        if (savedLang === 'en' || savedLang === 'pt-BR') {
          setLangState(savedLang);
        } else {
          // Detect device language if possible
          const deviceLocale = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
          setLangState(deviceLocale.startsWith('pt') ? 'pt-BR' : 'en');
        }
      } catch {
        setLangState('en');
      }
    };
    loadLang();
  }, []);

  const setLanguage = async (newLang: Language) => {
    setLangState(newLang);
    try {
      await AsyncStorage.setItem('lang', newLang);
    } catch (e) {
      console.error('Failed to save language:', e);
    }
  };

  // Toggles back and forth between Portuguese and English
  const toggleLanguage = async () => {
    const nextLang = lang === 'pt-BR' ? 'en' : 'pt-BR';
    await setLanguage(nextLang);
  };

  // Helper function to get text for a given translation key
  const t = (key: TranslationKey): string => {
    const dict = translations[lang] || translations.en;
    return dict[key] ?? translations.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to consume language translations in any component
export const useLanguage = () => useContext(LanguageContext);
