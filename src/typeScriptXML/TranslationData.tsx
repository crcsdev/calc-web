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
    menu_math_basics: "Math Basics",
    menu_colors: "Colors",
    header_return: "Return",
    menu_about: "About Us",
    menu_privacy: "Privacy Policy",
    menu_terms: "Terms of Use",
    math_header: "Math Basics",
    math_intro_title: "What is Mathematics?",
    math_intro_quote:
      '"Mathematics is the abstract study of quantity, structure, space, and change. ' +
      'It acts as a universal language and tool, using logical reasoning, patterns, ' +
      'and symbols to model and solve problems in science, technology, and everyday life." (MAA)',
    math_pillars_title: "The Four Pillars of Mathematics",
    math_pillars_intro: "Mathematics is broadly divided into several core branches:",
    math_pillar_arithmetic_name: "Arithmetic & Number Theory:",
    math_pillar_arithmetic_desc:
      "The foundational study of numbers (like addition and multiplication) and their properties.",
    math_pillar_algebra_name: "Algebra:",
    math_pillar_algebra_desc:
      "The study of structure and variables, allowing us to generalize relationships and solve unknown quantities through equations.",
    math_pillar_geometry_name: "Geometry & Topology:",
    math_pillar_geometry_desc:
      "The study of space, shapes, sizes, and relative positions of objects.",
    math_pillar_calculus_name: "Calculus & Analysis:",
    math_pillar_calculus_desc:
      "The study of change and motion, encompassing rates, limits, and how things accumulate over time.",
    math_arithmetic_title: "Arithmetic",
    math_arithmetic_intro:
      "Arithmetic is the oldest and most fundamental branch of mathematics, focusing on the study of numbers and the basic operations performed with them. It serves as the foundation for almost all other areas of math and is used daily around the world.",
    math_ops_intro: "Arithmetic is structured around four primary operations:",
    math_op_add_name: "Addition (+):",
    math_op_add_desc: "Combines quantities to find a total.",
    math_op_sub_name: "Subtraction (−):",
    math_op_sub_desc: "Finds the difference between quantities or removes a part from a whole.",
    math_op_mul_name: "Multiplication (×):",
    math_op_mul_desc: "Functions as repeated addition of the same number a specific number of times.",
    math_op_div_name: "Division (÷):",
    math_op_div_desc: "Splits a quantity into equal parts or finds how many times one number fits into another.",
    math_numbers_intro: "To perform these operations, arithmetic utilizes different categories of numbers:",
    math_num_natural_name: "Natural Numbers:",
    math_num_natural_desc: "Whole, positive counting numbers (0, 1, 2, 3...).",
    math_num_integer_name: "Integers:",
    math_num_integer_desc: "Include natural numbers, their negative opposites, and zero (..., -2, -1, 0, 1, 2...).",
    math_num_rational_name: "Rational Numbers:",
    math_num_rational_desc: "Fractions and decimals that represent parts of a whole (such as 1/2 or 0.5).",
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
    lang_button_text: "Português",
    about_title: "What's CALC?",
    about_desc: "CALC is a simple and free minimalist calculator developed to learn programming.",
    about_dev_title: "Who is the Developer?",
    about_dev_desc: "CALC is developed by Caio Ronald Carlos da Silva. Check out his profile on GitHub.",
    about_version: "Version:",
  },

  "pt-BR": {
    meta_title: "CALC | Calculadora Minimalista",
    meta_description: "CALC é uma calculadora gratuita. Simples, rápida e fácil de usar.",
    brand_name: "CALC",
    history: "Histórico",
    clear_history: "Limpar Histórico",
    history_empty: "Nenhum cálculo ainda",
    menu_math_basics: "Matemática Básica",
    menu_colors: "Cores",
    header_return: "Retornar",
    menu_about: "Sobre Nós",
    menu_privacy: "Política de Privacidade",
    menu_terms: "Termos de Uso",
    math_header: "Matemática Básica",
    math_intro_title: "O que é Matemática?",
    math_intro_quote:
      '"A matemática é o estudo abstrato da quantidade, estrutura, espaço e mudança. ' +
      'Ela funciona como uma linguagem e ferramenta universal, usando raciocínio lógico, ' +
      'padrões e símbolos para modelar e resolver problemas na ciência, tecnologia e no dia a dia." (MAA)',
    math_pillars_title: "Os Quatro Pilares da Matemática",
    math_pillars_intro: "A matemática é amplamente dividida em vários ramos centrais:",
    math_pillar_arithmetic_name: "Aritmética e Teoria dos Números:",
    math_pillar_arithmetic_desc:
      "O estudo fundamental dos números (como adição e multiplicação) e suas propriedades.",
    math_pillar_algebra_name: "Álgebra:",
    math_pillar_algebra_desc:
      "O estudo da estrutura e das variáveis, que nos permite generalizar relações e resolver quantidades desconhecidas por meio de equações.",
    math_pillar_geometry_name: "Geometria e Topologia:",
    math_pillar_geometry_desc:
      "O estudo do espaço, das formas, dos tamanhos e das posições relativas dos objetos.",
    math_pillar_calculus_name: "Cálculo e Análise:",
    math_pillar_calculus_desc:
      "O estudo da mudança e do movimento, abrangendo taxas, limites e como as coisas se acumulam ao longo do tempo.",
    math_arithmetic_title: "Aritmética",
    math_arithmetic_intro:
      "A aritmética é o ramo mais antigo e fundamental da matemática, focado no estudo dos números e das operações básicas realizadas com eles. Ela serve como base para quase todas as outras áreas da matemática e é usada diariamente em todo o mundo.",
    math_ops_intro: "A aritmética é estruturada em torno de quatro operações principais:",
    math_op_add_name: "Adição (+):",
    math_op_add_desc: "Combina quantidades para encontrar um total.",
    math_op_sub_name: "Subtração (−):",
    math_op_sub_desc: "Encontra a diferença entre quantidades ou remove uma parte de um todo.",
    math_op_mul_name: "Multiplicação (×):",
    math_op_mul_desc: "Funciona como a soma repetida do mesmo número um número específico de vezes.",
    math_op_div_name: "Division (÷):",
    math_op_div_desc:
      "Divide uma quantidade em partes iguais ou encontra quantas vezes um número cabe em outro.",
    math_numbers_intro: "Para realizar essas operações, a aritmética utiliza diferentes categorias de números:",
    math_num_natural_name: "Números Naturais:",
    math_num_natural_desc: "Números inteiros positivos usados para contar (0, 1, 2, 3...).",
    math_num_integer_name: "Números Inteiros:",
    math_num_integer_desc: "Incluem os números naturais, seus opostos negativos e o zero (..., -2, -1, 0, 1, 2...).",
    math_num_rational_name: "Números Racionais:",
    math_num_rational_desc: "Frações e decimais que representam partes de um todo (como 1/2 ou 0,5).",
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
    lang_button_text: "Inglês",
    about_title: "O que é o CALC?",
    about_desc: "CALC é uma calculadora simples e gratuita, desenvolvida para aprender programação.",
    about_dev_title: "Quem é o Desenvolvedor?",
    about_dev_desc: "O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no GitHub.",
    about_version: "Versão:",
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
