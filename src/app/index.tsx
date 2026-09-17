import AsyncStorage from '@react-native-async-storage/async-storage';
import Decimal from 'decimal.js';
import * as Localization from 'expo-localization';
import * as NavigationBar from 'expo-navigation-bar';
import { Delete, History, Menu, Trash } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Linking, Modal, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function mainScreen() {

  // DVH HELPER

  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const usableHeight = height - insets.top - insets.bottom;
  const dvh = (percentage: number) => (usableHeight * percentage) / 100;

  // MENU BUTTON ANIMATION

  const [isOpen, setIsOpen] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const handleMenuPress = () => {
    const toValue = isOpen ? 0 : 1;
    Animated.timing(rotateAnim, {
      toValue,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    Animated.timing(rotateAnim, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    setIsOpen(false);
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "90deg"],
  });

  // LOGIC

  const [resultString, setResultString] = useState('0');
  const [spam, setSpam] = useState('');
  const [resultConfirmation, setResultConfirmation] = useState(false);
  const [resolvedExpression, setResolvedExpression] = useState('');
  const [lastOperatorAndOperand, setLastOperatorAndOperand] = useState('');

  const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const OPERATOR_LIKE = ['+', '-', '*', '/', '.'];
  const isDigit = (ch: string) => DIGITS.includes(ch);
  const isOperatorLike = (ch: string) => OPERATOR_LIKE.includes(ch);

  const currentNumber = (str: string) => {
    const match = str.match(/[^+\-*/()]+$/);
    return match ? match[0] : "";
  };

  const formatExpression = (expression: string) =>
    expression
      .replace(/\*/g, "×")
      .replace(/\//g, "÷")
      .replace(/-?\d+(?:\.\d*)?/g, match => {
        const isNegative = match.startsWith('-');
        const clean = isNegative ? match.slice(1) : match;
        const [intPart, decPart] = clean.split('.');
        const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        const result = decPart !== undefined ? `${withThousands}.${decPart}` : withThousands;
        return isNegative ? `-${result}` : result;
      });

  const evalWithDecimal = (expr: string): Decimal => {
    const tokens = expr.match(/(\d+\.?\d*)|[+\-*/()]/g) || [];
    const toRPN = (tokens: string[]) => {
      const output: string[] = [];
      const ops: string[] = [];
      const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };
      for (const t of tokens) {
        if (/\d/.test(t)) output.push(t);
        else if (t === '(') ops.push(t);
        else if (t === ')') {
          while (ops.length && ops[ops.length - 1] !== '(') output.push(ops.pop()!);
          ops.pop();
        } else {
          while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) output.push(ops.pop()!);
          ops.push(t);
        }
      }
      while (ops.length) output.push(ops.pop()!);
      return output;
    };
    const rpn = toRPN(tokens);
    const stack: Decimal[] = [];
    for (const t of rpn) {
      if (/\d/.test(t)) stack.push(new Decimal(t));
      else {
        const b = stack.pop()!, a = stack.pop()!;
        if (t === '+') stack.push(a.plus(b));
        if (t === '-') stack.push(a.minus(b));
        if (t === '*') stack.push(a.times(b));
        if (t === '/') stack.push(a.dividedBy(b));
      }
    }
    return stack[0];
  };

  const safeEval = (expr: string) => evalWithDecimal(expr).toString();

  const getLastOperatorAndOperand = (expression: string) => {
    const regex = /([\+\-\*\/])\s*(-?\d+(?:\.\d+)?)\s*$/;
    const match = expression.match(regex);
    if (match) setLastOperatorAndOperand(match[1] + match[2]);
  };

  const arithmeticOperations = (expression: string) => {
    try {
      const result = safeEval(expression);
      addToHistory(expression, result);
      setResultString(result);
      setResolvedExpression(result);
      setSpam('');
      setResultConfirmation(true);
    } catch { }
  };

  const updatePreview = (expression: string) => {
    try {
      setSpam(formatExpression(safeEval(expression)));
    } catch {
      setSpam('');
    }
  };

  const handleEquals = () => {
    let expr = resultString;
    if (resultString === resolvedExpression) {
      expr = resultString + lastOperatorAndOperand;
    } else {
      getLastOperatorAndOperand(resultString);
    }
    arithmeticOperations(expr);
  };

  const handleBackspace = () => {
    const next = resultString.slice(0, -1);
    if (next === '') {
      resultCleaner();
      return;
    }
    setResultString(next);
    updatePreview(next);
  };

  const handleDecimalPoint = () => {
    if (currentNumber(resultString).includes('.')) return;
    const lastChar = resultString.at(-1) ?? '';
    const needsLeadingZero = resultString === '0' || ['+', '-', '*', '/', '('].includes(lastChar);
    const next = resultString + (needsLeadingZero ? '0.' : '.');
    setResultString(next);
    updatePreview(next);
  };

  const resultCleaner = () => {
    setResultString('0');
    setSpam('');
  };

  const showWhatAreClicked = (button: string) => {
    let str = resultString;

    if (resultConfirmation) {
      if (isOperatorLike(button)) {
        setResultConfirmation(false);
      } else if (button !== '=') {
        setResultConfirmation(false);
        resultCleaner();
        str = '0';
      }
    }

    if (button === '=') return handleEquals();
    if (button === 'C') return handleBackspace();
    if (button === 'AC') return resultCleaner();
    if (button === '.') return handleDecimalPoint();

    const lastChar = str.at(-1) ?? '';

    if ((button === '+' || button === '-') && (lastChar === '+' || lastChar === '-')) {
      str = str.slice(0, -1) + button;
      setResultString(str);
      updatePreview(str);
      return;
    }

    if ((button === '*' || button === '/') && isOperatorLike(lastChar)) {
      str = str.slice(0, -1) + button;
      if (isOperatorLike(str.at(-2) ?? '')) {
        str = str.slice(0, -2) + str.at(-1);
      }
      setResultString(str);
      updatePreview(str);
      return;
    }

    if (button === ')' && (isOperatorLike(lastChar) || lastChar === '(')) return;

    if (button === '(' && isDigit(lastChar)) {
      if (str === '0') {
        str = '(';
        setResultString(str);
        updatePreview(str);
      }
      return;
    }

    if (isDigit(button) && lastChar === ')') return;

    if (str === '0') str = '';
    str += button;
    if (['/', '*', '.', ')'].includes(str)) str = '0';

    setResultString(str);
    updatePreview(str);
  };

  // POPUPS

  const [mathOpen, setMathOpen] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const Popup = ({ visible, onClose, children }: { visible: boolean, onClose: () => void, children: React.ReactNode }) => {
    const slideAnim = useRef(new Animated.Value(0)).current;
    const [mounted, setMounted] = useState(visible);

    useEffect(() => {
      if (visible) {
        setMounted(true);
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 150,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }).start();
      } else {
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 120,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }).start(() => setMounted(false));
      }
    }, [visible]);

    if (!mounted) return null;

    const translateY = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] });

    return (
      <Modal visible transparent animationType="none" onRequestClose={onClose}>
        <View style={styles.backdrop} pointerEvents="box-none">
          <Pressable style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} onPress={onClose} />
          <Animated.View style={[styles.popupContent, { opacity: slideAnim, transform: [{ translateY }] }]}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {children}
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    );
  };

  // HISTORY

  const [historyEntries, setHistoryEntries] = useState<{ expression: string, result: string }[]>([]);

  const addToHistory = (expression: string, result: string) => {
    setHistoryEntries(prev => {
      const next = [...prev, { expression, result }];
      AsyncStorage.setItem('historyEntries', JSON.stringify(next));
      return next;
    });
  };

  const clearHistory = () => {
    setHistoryEntries([]);
    AsyncStorage.removeItem('historyEntries');
  };

  const useHistoryEntry = (index: number) => {
    const entry = historyEntries[index];
    if (!entry) return;
    setResultString(entry.result);
    setResolvedExpression(entry.result);
    setResultConfirmation(true);
  };

  // FONT-FIT: HERE THE FONT ARE RESIZED TO FIT ON THE SCREEN
  const [resultFontSize, setResultFontSize] = useState(7);
  useEffect(() => {
    const len = formatExpression(resultString).length;
    const size = len <= 8 ? 7 : Math.max(2, 7 - (len - 8) * 0.4);
    setResultFontSize(size);
  }, [resultString]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Enter') return showWhatAreClicked('=');
      if (event.key === 'Escape' || event.key === 'Delete') return resultCleaner();
      if (event.key === 'Backspace') return handleBackspace();
      if (event.key === '/') return showWhatAreClicked('/');
      if (event.key === '*' || event.key.toLowerCase() === 'x') return showWhatAreClicked('*');
      if (event.key === '.' || event.key === ',') return handleDecimalPoint();
      if (isDigit(event.key) || ['+', '-', '(', ')'].includes(event.key)) {
        return showWhatAreClicked(event.key);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [resultString, resultConfirmation, resolvedExpression, lastOperatorAndOperand]);

  // COLOR SCHEME

  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [textColor, setTextColor] = useState('#000000');
  const [statusBarStyle, setStatusBarStyle] = useState<'dark-content' | 'light-content'>('dark-content');

  const applyColor = (hex: string) => {
    setBgColor(hex);
    const isDark = ['#000000', '#6667AB', '#BB2649'].includes(hex);
    setTextColor(isDark ? '#FFFFFF' : '#000000');
    setStatusBarStyle(isDark ? 'light-content' : 'dark-content');
    setColorsOpen(false);
    AsyncStorage.setItem('bgColor', hex);
  };

  const COLORS = [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#000000' },
    { name: 'Blue', hex: '#6667AB' },
    { name: 'Green', hex: '#90EE90' },
    { name: 'Pink', hex: '#FFB6C1' },
    { name: 'Purple', hex: '#CBC3E3' },
    { name: 'Yellow', hex: '#F5DF4D' },
    { name: 'Red', hex: '#BB2649' },
  ];

  // NAV THEME SYNC

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', bgColor);
  }, [bgColor]);

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    NavigationBar.setStyle(textColor === '#FFFFFF' ? 'light' : 'dark');
  }, [textColor]);

  // SW REGISTRATION

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!('serviceWorker' in navigator)) return;

    navigator.serviceWorker.register('/serviceWorker.js')
      .then(reg => console.log('Service Worker registered:', reg))
      .catch(err => console.error('Service Worker registration failed:', err));
  }, []);

  // TRANSLATION

  const translations = {
    en: {
      brand_name: "CALC",
      history: "History",
      clear_history: "Clear History",
      menu_math_basics: "Math Basics",
      menu_colors: "Colors",
      menu_about: "About Us",
      math_header: "Math Basics",
      math_intro_title: "What's is Mathematics?",
      math_intro_quote: "\"Mathematics is the abstract study of quantity, structure, space, and change. It acts as a universal language and tool, using logical reasoning, patterns, and symbols to model and solve problems in science, technology, and everyday life.\" (MAA)",
      math_pillars_title: "The Four Pillars of Mathematics",
      math_pillars_intro: "Mathematics is broadly divided into several core branches:",
      math_pillar_arithmetic_name: "Arithmetic & Number Theory:",
      math_pillar_arithmetic_desc: "The foundational study of numbers (like addition and multiplication) and their properties.",
      math_pillar_algebra_name: "Algebra:",
      math_pillar_algebra_desc: "The study of structure and variables, allowing us to generalize relationships and solve unknown quantities through equations.",
      math_pillar_geometry_name: "Geometry & Topology:",
      math_pillar_geometry_desc: "The study of space, shapes, sizes, and relative positions of objects.",
      math_pillar_calculus_name: "Calculus & Analysis:",
      math_pillar_calculus_desc: "The study of change and motion, encompassing rates, limits, and how things accumulate over time.",
      math_arithmetic_title: "Arithmetic",
      math_arithmetic_intro: "Arithmetic is the oldest and most fundamental branch of mathematics, focusing on the study of numbers and the basic operations performed with them. It serves as the foundation for almost all other areas of math and is used daily around the world.",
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
      color_white: "White", color_black: "Black", color_blue: "Blue", color_green: "Green",
      color_pink: "Pink", color_purple: "Purple", color_yellow: "Yellow", color_red: "Red",
      about_title: "What's CALC?",
      about_desc: "CALC is a simple and free calculator developed to learn programming.",
      about_dev_title: "Who is the Developer?",
      about_dev_desc: "CALC is developed by Caio Ronald Carlos da Silva. Check out his profile on GitHub.",
    },
    "pt-BR": {
      brand_name: "CALC",
      history: "Histórico",
      clear_history: "Limpar Histórico",
      menu_math_basics: "Matemática Básica",
      menu_colors: "Cores",
      menu_about: "Sobre Nós",
      math_header: "Matemática Básica",
      math_intro_title: "O que é Matemática?",
      math_intro_quote: "\"A matemática é o estudo abstrato da quantidade, estrutura, espaço e mudança. Ela funciona como uma linguagem e ferramenta universal, usando raciocínio lógico, padrões e símbolos para modelar e resolver problemas na ciência, tecnologia e no dia a dia.\" (MAA)",
      math_pillars_title: "Os Quatro Pilares da Matemática",
      math_pillars_intro: "A matemática é amplamente dividida em vários ramos centrais:",
      math_pillar_arithmetic_name: "Aritmética e Teoria dos Números:",
      math_pillar_arithmetic_desc: "O estudo fundamental dos números (como adição e multiplicação) e suas propriedades.",
      math_pillar_algebra_name: "Álgebra:",
      math_pillar_algebra_desc: "O estudo da estrutura e das variáveis, que nos permite generalizar relações e resolver quantidades desconhecidas por meio de equações.",
      math_pillar_geometry_name: "Geometria e Topologia:",
      math_pillar_geometry_desc: "O estudo do espaço, das formas, dos tamanhos e das posições relativas dos objetos.",
      math_pillar_calculus_name: "Cálculo e Análise:",
      math_pillar_calculus_desc: "O estudo da mudança e do movimento, abrangendo taxas, limites e como as coisas se acumulam ao longo do tempo.",
      math_arithmetic_title: "Aritmética",
      math_arithmetic_intro: "A aritmética é o ramo mais antigo e fundamental da matemática, focado no estudo dos números e das operações básicas realizadas com eles. Ela serve como base para quase todas as outras áreas da matemática e é usada diariamente em todo o mundo.",
      math_ops_intro: "A aritmética é estruturada em torno de quatro operações principais:",
      math_op_add_name: "Adição (+):",
      math_op_add_desc: "Combina quantidades para encontrar um total.",
      math_op_sub_name: "Subtração (−):",
      math_op_sub_desc: "Encontra a diferença entre quantidades ou remove uma parte de um todo.",
      math_op_mul_name: "Multiplicação (×):",
      math_op_mul_desc: "Funciona como a soma repetida do mesmo número um número específico de vezes.",
      math_op_div_name: "Divisão (÷):",
      math_op_div_desc: "Divide uma quantidade em partes iguais ou encontra quantas vezes um número cabe em outro.",
      math_numbers_intro: "Para realizar essas operações, a aritmética utiliza diferentes categorias de números:",
      math_num_natural_name: "Números Naturais:",
      math_num_natural_desc: "Números inteiros positivos usados para contar (0, 1, 2, 3...).",
      math_num_integer_name: "Números Inteiros:",
      math_num_integer_desc: "Incluem os números naturais, seus opostos negativos e o zero (..., -2, -1, 0, 1, 2...).",
      math_num_rational_name: "Números Racionais:",
      math_num_rational_desc: "Frações e decimais que representam partes de um todo (como 1/2 ou 0,5).",
      color_white: "Branco", color_black: "Preto", color_blue: "Azul", color_green: "Verde",
      color_pink: "Rosa", color_purple: "Roxo", color_yellow: "Amarelo", color_red: "Vermelho",
      about_title: "O que é o CALC?",
      about_desc: "CALC é uma calculadora simples e gratuita, desenvolvida para aprender programação.",
      about_dev_title: "Quem é o Desenvolvedor?",
      about_dev_desc: "O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no GitHub.",
    },
  } as const;

  type Lang = keyof typeof translations;

  const getPreferredLanguage = (): Lang => {
    const locale = Localization.getLocales()[0]?.languageCode ?? 'en';
    return locale === 'pt' ? 'pt-BR' : 'en';
  };

  const [lang, setLang] = useState<Lang>(getPreferredLanguage());
  const t = translations[lang];

  const toggleLanguage = () => {
    setLang(prev => {
      const next = prev === 'pt-BR' ? 'en' : 'pt-BR';
      AsyncStorage.setItem('lang', next);
      return next;
    });
  };

  // SETTINGS LOADER (runs after all state/handlers above are defined)

  useEffect(() => {
    (async () => {
      const savedColor = await AsyncStorage.getItem('bgColor');
      if (savedColor) applyColor(savedColor);

      const savedHistory = await AsyncStorage.getItem('historyEntries');
      if (savedHistory) setHistoryEntries(JSON.parse(savedHistory));

      const savedLang = await AsyncStorage.getItem('lang');
      if (savedLang === 'en' || savedLang === 'pt-BR') setLang(savedLang);
    })();
  }, []);

  // ===================================================================

  return (
    <View style={[styles.mainContainer, { paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor: bgColor }]}>
      <StatusBar barStyle={statusBarStyle} />

      <View style={styles.workableContainer}>

        <View style={styles.screenContainer}>
          {/* NAVIGATION BAR: VERTICALLY BAR WITH ROUNDED CORNERS TO NAVIGATE ON THE APP */}
          <View style={[styles.navbar, { backgroundColor: bgColor, width: dvh(9) }]}>
            <Pressable onPress={handleMenuPress} style={[styles.menuButton, { width: dvh(7), height: "50%" }]}>
              <Animated.View style={{ transform: [{ rotate: spin }] }}>
                <Menu size={dvh(5)} color={textColor} />
              </Animated.View>
            </Pressable>
            <Pressable onPress={() => setHistoryOpen(!historyOpen)} style={[styles.menuButton, { width: dvh(7), height: "50%" }]}>
              <History size={dvh(5)} color={textColor} />
            </Pressable>
          </View>

          {/* VIEW SCREEN: VIEW TO SHOW THE NUBERS */}
          <View style={styles.textScreen}>
            <Text style={[styles.screenText, { fontSize: dvh(resultFontSize), color: textColor }]}>{formatExpression(resultString)}</Text>
            <Text style={[styles.screenText, { fontSize: dvh(resultFontSize), opacity: 0.5, color: textColor }]}>{spam}</Text>
          </View>
        </View>

        {/* BUTTONS: VIEW WITH THE PRESSABLE NUMBERS */}
        <View style={styles.buttonsContainer}>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('(')}><Text style={{ fontSize: dvh(5), color: textColor }}>(</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked(')')}><Text style={{ fontSize: dvh(5), color: textColor }}>)</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('/')}><Text style={{ fontSize: dvh(5), color: textColor }}>÷</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('*')}><Text style={{ fontSize: dvh(5), color: textColor }}>×</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('7')}><Text style={{ fontSize: dvh(5), color: textColor }}>7</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('8')}><Text style={{ fontSize: dvh(5), color: textColor }}>8</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('9')}><Text style={{ fontSize: dvh(5), color: textColor }}>9</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('-')}><Text style={{ fontSize: dvh(5), color: textColor }}>-</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('4')}><Text style={{ fontSize: dvh(5), color: textColor }}>4</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('5')}><Text style={{ fontSize: dvh(5), color: textColor }}>5</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('6')}><Text style={{ fontSize: dvh(5), color: textColor }}>6</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('+')}><Text style={{ fontSize: dvh(5), color: textColor }}>+</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('1')}><Text style={{ fontSize: dvh(5), color: textColor }}>1</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('2')}><Text style={{ fontSize: dvh(5), color: textColor }}>2</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('3')}><Text style={{ fontSize: dvh(5), color: textColor }}>3</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('=')}><Text style={{ fontSize: dvh(5), color: textColor }}>=</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={() => showWhatAreClicked('0')}><Text style={{ fontSize: dvh(5), color: textColor }}>0</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={handleDecimalPoint}><Text style={{ fontSize: dvh(5), color: textColor }}>.</Text></Pressable>
          <Pressable style={styles.containerButtons} onPress={resultCleaner}><Trash color={textColor} /></Pressable>
          <Pressable style={styles.containerButtons} onPress={handleBackspace}><Delete color={textColor} /></Pressable>
        </View>

        <Popup visible={isOpen} onClose={closeMenu}>
          <Text style={styles.popupTitle}>{t.brand_name}</Text>
          <Pressable onPress={() => { closeMenu(); setMathOpen(true); }}><Text style={styles.popupItemText}>{t.menu_math_basics}</Text></Pressable>
          <Pressable onPress={() => { closeMenu(); setColorsOpen(true); }}><Text style={styles.popupItemText}>{t.menu_colors}</Text></Pressable>
          <Pressable onPress={() => { closeMenu(); setAboutOpen(true); }}><Text style={styles.popupItemText}>{t.menu_about}</Text></Pressable>
          <Pressable onPress={toggleLanguage}><Text style={styles.popupItemText}>{lang === 'pt-BR' ? 'English' : 'Português'}</Text></Pressable>
        </Popup>

        <Popup visible={historyOpen} onClose={() => setHistoryOpen(false)}>
          <Text style={styles.popupTitle}>{t.history}</Text>
          <Pressable onPress={clearHistory} style={{ marginBottom: 12 }}>
            <Text style={styles.popupClearText}>{t.clear_history}</Text>
          </Pressable>
          {[...historyEntries].reverse().map((entry, i) => {
            const realIndex = historyEntries.length - 1 - i;
            return (
              <Pressable key={realIndex} onPress={() => useHistoryEntry(realIndex)}>
                <Text style={styles.popupItemText}>{formatExpression(entry.expression)} = {formatExpression(entry.result)}</Text>
              </Pressable>
            );
          })}
        </Popup>

        <Popup visible={mathOpen} onClose={() => setMathOpen(false)}>
          <Text style={styles.popupTitle}>{t.math_header}</Text>
          <Text style={styles.popupSubtitle}>{t.math_intro_title}</Text>
          <Text style={styles.popupItemText}>{t.math_intro_quote}</Text>

          <Text style={styles.popupSubtitle}>{t.math_pillars_title}</Text>
          <Text style={styles.popupItemText}>{t.math_pillars_intro}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_arithmetic_name} </Text>{t.math_pillar_arithmetic_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_algebra_name} </Text>{t.math_pillar_algebra_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_geometry_name} </Text>{t.math_pillar_geometry_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_pillar_calculus_name} </Text>{t.math_pillar_calculus_desc}</Text>

          <Text style={styles.popupSubtitle}>{t.math_arithmetic_title}</Text>
          <Text style={styles.popupItemText}>{t.math_arithmetic_intro}</Text>
          <Text style={styles.popupItemText}>{t.math_ops_intro}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_add_name} </Text>{t.math_op_add_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_sub_name} </Text>{t.math_op_sub_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_mul_name} </Text>{t.math_op_mul_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_op_div_name} </Text>{t.math_op_div_desc}</Text>
          <Text style={styles.popupItemText}>{t.math_numbers_intro}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_natural_name} </Text>{t.math_num_natural_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_integer_name} </Text>{t.math_num_integer_desc}</Text>
          <Text style={styles.popupItemText}><Text style={styles.popupBold}>{t.math_num_rational_name} </Text>{t.math_num_rational_desc}</Text>
        </Popup>

        <Popup visible={colorsOpen} onClose={() => setColorsOpen(false)}>
          <Text style={styles.popupTitle}>{t.menu_colors}</Text>
          {COLORS.map(c => (
            <Pressable key={c.hex} onPress={() => applyColor(c.hex)} style={styles.colorRow}>
              <View style={{ width: 24, height: 24, backgroundColor: c.hex, borderRadius: 4 }} />
              <Text style={styles.popupItemText}>{t[`color_${c.name.toLowerCase()}` as keyof typeof t]}</Text>
            </Pressable>
          ))}
        </Popup>

        <Popup visible={aboutOpen} onClose={() => setAboutOpen(false)}>
          <Text style={styles.popupTitle}>{t.about_title}</Text>
          <Text style={styles.popupItemText}>{t.about_desc}</Text>
          <Text style={styles.popupSubtitle}>{t.about_dev_title}</Text>
          <Text style={styles.popupItemText}>
            {lang === 'pt-BR' ? 'O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no ' : 'CALC is developed by Caio Ronald Carlos da Silva. Check out his profile on '}
            <Text style={styles.popupLink} onPress={() => Linking.openURL('https://github.com/caioronaldsilva')}>GitHub</Text>.
          </Text>
        </Popup>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FFFFFF",
  },
  workableContainer: {
    flex: 1,
    width: "100%",
  },
  screenContainer: {
    flex: 1,
    flexDirection: "row",
  },
  navbar: {
    margin: 12,
    alignSelf: "flex-start",
    borderRadius: 100,
    alignItems: "center",
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    gap: 0,
    boxShadow: "0px 8px 16px 0px rgba(0, 0, 0, 0.15)",
    elevation: 4,
    height: "100%",
  },
  title: {
    textAlign: "left",
    fontFamily: "Jakarta-Bold",
    marginHorizontal: 12,
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  menuButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  textScreen: {
    flex: 1,
  },
  screenText: {
    fontFamily: "Jakarta-Bold",
    textAlign: "right",
    padding: 12,
  },
  buttonsContainer: {
    flex: 3,
    flexDirection: "row",
    flexWrap: 'wrap',
    width: "100%",
  },
  containerButtons: {
    width: '25%',
    height: '20%',
    fontFamily: "Jakarta-Bold",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
  },
  popupContent: {
    marginTop: 90,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '92%',
    maxHeight: '75%',
    zIndex: 2,
    elevation: 2,
  },
  popupTitle: {
    fontFamily: "Jakarta-Bold",
    fontSize: 22,
    marginBottom: 16,
  },
  popupItemText: {
    fontSize: 16,
    paddingVertical: 6,
  },
  popupClearText: {
    fontSize: 16,
    color: '#BB2649',
    fontFamily: "Jakarta-Bold",
  },
  popupSubtitle: {
    fontFamily: "Jakarta-Bold",
    fontSize: 17,
    marginTop: 14,
    marginBottom: 6,
  },
  popupBold: {
    fontFamily: "Jakarta-Bold",
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  popupLink: {
    fontFamily: "Jakarta-Bold",
    textDecorationLine: 'underline',
  },
});