import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Platform, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Keypad } from '../components/Keypad';
import { NavBar } from '../components/NavBar';
import { ResultScreen } from '../components/ResultScreen';
import { AboutPopup } from '../components/popups/AboutPopup';
import { ColorsPopup } from '../components/popups/ColorsPopup';
import { HistoryPopup } from '../components/popups/HistoryPopup';
import { MathPopup } from '../components/popups/MathPopup';
import { MenuPopup } from '../components/popups/MenuPopup';
import { useCalculator } from '../hooks/useCalculator';
import { useClipboardActions } from '../hooks/useClipboardActions';
import { useHistory } from '../hooks/useHistory';
import { useTheme } from '../hooks/useTheme';
import { useTranslations } from '../hooks/useTranslations';
import { styles } from '../styles/styles';

export default function MainScreen() {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const usableHeight = height - insets.top;
  const dvh = (percentage: number) => (usableHeight * percentage) / 100;

  // Menu animation
  const [isOpen, setIsOpen] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const handleMenuPress = () => {
    Animated.timing(rotateAnim, {
      toValue: isOpen ? 0 : 1,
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

  const spin = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "90deg"] });

  // Feature hooks
  const { historyEntries, addToHistory, clearHistory, loadHistory } = useHistory();
  const calc = useCalculator(addToHistory);
  const { copyResult, pasteIntoExpression } = useClipboardActions(calc.resultString, calc.showWhatAreClicked);
  const { bgColor, textColor, statusBarStyle, applyColor, loadColor } = useTheme();
  const { lang, t, toggleLanguage, loadLang } = useTranslations();

  // Popup visibility
  const [mathOpen, setMathOpen] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Physical keyboard + paste (web only)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Enter') return calc.showWhatAreClicked('=');
      if (event.key === 'Escape' || event.key === 'Delete') return calc.resultCleaner();
      if (event.key === 'Backspace') return calc.handleBackspace();
      if (event.key === '/') return calc.showWhatAreClicked('/');
      if (event.key === '*' || event.key.toLowerCase() === 'x') return calc.showWhatAreClicked('*');
      if (event.key === '.' || event.key === ',') return calc.handleDecimalPoint();
      if (['0','1','2','3','4','5','6','7','8','9','+','-','(',')'].includes(event.key)) {
        return calc.showWhatAreClicked(event.key);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [calc.resultString, calc.resultConfirmation, calc.resolvedExpression, calc.lastOperatorAndOperand]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const pasteHandler = (event: ClipboardEvent) => {
      const text = event.clipboardData?.getData('text') ?? '';
      const sanitized = text.replace(/[^0-9.+\-/*()]/g, '');
      if (sanitized) sanitized.split('').forEach((char) => calc.showWhatAreClicked(char));
    };
    document.addEventListener('paste', pasteHandler);
    return () => document.removeEventListener('paste', pasteHandler);
  }, [calc.resultString, calc.resultConfirmation, calc.resolvedExpression, calc.lastOperatorAndOperand]);

  // Service worker (web only)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/serviceWorker.js')
      .then(reg => console.log('Service Worker registered:', reg))
      .catch(err => console.error('Service Worker registration failed:', err));
  }, []);

  // Load saved settings on mount
  useEffect(() => {
    loadColor();
    loadHistory();
    loadLang();
  }, []);

  return (
    <View style={[styles.mainContainer, { backgroundColor: bgColor }]}>
      <ExpoStatusBar style={statusBarStyle === 'light-content' ? 'light' : 'dark'} />

      <View style={[styles.workableContainer, { paddingTop: insets.top }]}>
        <View style={styles.screenContainer}>
          <NavBar
            dvh={dvh}
            textColor={textColor}
            bgColor={bgColor}
            spin={spin}
            onMenuPress={handleMenuPress}
            onHistoryPress={() => setHistoryOpen(!historyOpen)}
          />
          <ResultScreen
            dvh={dvh}
            textColor={textColor}
            resultString={calc.resultString}
            spam={calc.spam}
            copyResult={copyResult}
            pasteIntoExpression={pasteIntoExpression}
          />
        </View>

        <View style={styles.buttonsContainer}>
          <Keypad
            dvh={dvh}
            textColor={textColor}
            onButtonPress={calc.showWhatAreClicked}
            onDecimalPoint={calc.handleDecimalPoint}
            onClear={calc.resultCleaner}
            onBackspace={calc.handleBackspace}
          />
        </View>

        <MenuPopup
          visible={isOpen}
          onClose={closeMenu}
          t={t}
          lang={lang}
          toggleLanguage={toggleLanguage}
          openMath={() => setMathOpen(true)}
          openColors={() => setColorsOpen(true)}
          openAbout={() => setAboutOpen(true)}
        />
        <HistoryPopup
          visible={historyOpen}
          onClose={() => setHistoryOpen(false)}
          t={t}
          historyEntries={historyEntries}
          clearHistory={clearHistory}
          onSelectEntry={calc.setResultFromHistory}
        />
        <MathPopup visible={mathOpen} onClose={() => setMathOpen(false)} t={t} />
        <ColorsPopup visible={colorsOpen} onClose={() => setColorsOpen(false)} t={t} onSelectColor={applyColor} />
        <AboutPopup visible={aboutOpen} onClose={() => setAboutOpen(false)} t={t} lang={lang} />
      </View>
    </View>
  );
}