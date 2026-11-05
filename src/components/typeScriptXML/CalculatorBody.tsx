import {
  SYMBOL_TO_OPERATOR,
  appendKey,
  evaluateExpression,
  formatExpression,
  getLastOperatorAndOperand,
  isOperatorLike,
  previewExpression,
} from "@/src/components/typeScript/MathOperations";
import { useKeyboardShortcuts } from "@/src/components/typeScript/UseKeyboardShortcuts";
import { CalculatorKeyboard } from "@/src/components/typeScriptXML/CalculatorKeyboard";
import { CalculatorScreen } from "@/src/components/typeScriptXML/CalculatorScreen";
import { useTheme } from "@/src/components/typeScriptXML/ColorScripts";
import { ColorsMenu } from "@/src/components/typeScriptXML/ColorsMenu";
import { HistoryItem, HistoryModal } from "@/src/components/typeScriptXML/HistoryModal";
import { MainMenu } from "@/src/components/typeScriptXML/MainMenu";
import { NavigationBar } from "@/src/components/typeScriptXML/NavigationBar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";
import { Platform, StatusBar, StyleSheet, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HISTORY_STORAGE_KEY = "calc_history";

// null = calculator only. Only one popup can be visible at a time.
type Popup = null | "main" | "colors" | "history";

export const CalculatorBody = () => {
  const { theme } = useTheme();
  const [resultString, setResultString] = useState("0");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [popup, setPopup] = useState<Popup>(null);

  // Sub-menus of the main menu go back to it; everything else closes.
  const closeSubMenu = () => setPopup("main");
  const closeAll = () => setPopup(null);

  // Refs: they don't affect rendering.
  const expressionRef = useRef("0"); // always-current copy of resultString
  const resultConfirmation = useRef(false); // true right after "="
  const resolvedExpression = useRef(""); // last computed result
  const lastOperation = useRef(""); // e.g. "+2", repeated by pressing "=" again

  // Single place that updates the expression, so ref and state never diverge.
  // Needed because pasting calls the handler many times before a re-render.
  const updateExpression = (value: string) => {
    expressionRef.current = value;
    setResultString(value);
  };

  // Load history from AsyncStorage on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
        if (stored) setHistory(JSON.parse(stored));
      } catch (err) {
        console.error("Failed to load history:", err);
      }
    };
    loadHistory();
  }, []);

  const saveHistory = async (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    try {
      await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(newHistory));
    } catch (err) {
      console.error("Failed to save history:", err);
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    try {
      await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch (err) {
      console.error("Failed to clear history:", err);
    }
  };

  // Derived value: hidden when it would just repeat the expression.
  const preview = previewExpression(resultString);
  const shownPreview = preview === resultString ? "" : preview;

  const handleEquals = () => {
    let expression = expressionRef.current;
    if (expression === resolvedExpression.current) {
      // "=" again on a resolved result repeats the last operation.
      expression += lastOperation.current;
    } else {
      lastOperation.current = getLastOperatorAndOperand(expression);
    }

    try {
      const result = evaluateExpression(expression);
      resolvedExpression.current = result;
      resultConfirmation.current = true;
      updateExpression(result);

      // Only save non-trivial expressions into history
      if (expression !== result && expression.length > 0) {
        saveHistory([...history, { expression, result }]);
      }
    } catch {
      // Incomplete expression: do nothing.
    }
  };

  const handleKeyPress = (key: string) => {
    const button = SYMBOL_TO_OPERATOR[key] ?? key; // "÷" -> "/", "×" -> "*"
    let current = expressionRef.current;

    // After a result, an operator continues it; anything else starts fresh.
    if (resultConfirmation.current && button !== "=") {
      resultConfirmation.current = false;
      if (!isOperatorLike(button)) current = "0";
    }

    if (button === "=") return handleEquals();
    if (button === "AC") return updateExpression("0");
    if (button === "C") return updateExpression(current.slice(0, -1) || "0");

    updateExpression(appendKey(current, button));
  };

  const handleSelectHistoryEntry = (entry: HistoryItem) => {
    updateExpression(entry.result);
    resolvedExpression.current = entry.result;
    resultConfirmation.current = true;
  };

  // Physical keyboard, Ctrl+C and paste (web only), off while a popup is open.
  useKeyboardShortcuts({
    onKey: handleKeyPress,
    getText: () => expressionRef.current,
    enabled: popup === null,
  });

  // MAINTENANCE: on web, use CSS env() so the browser updates the insets itself
  // (including after rotation). Native keeps SafeAreaView. env() works because
  // +html.tsx has viewport-fit=cover.
  const WEB_SAFE_AREA = {
    paddingTop: "env(safe-area-inset-top)",
    paddingLeft: "env(safe-area-inset-left)",
    paddingRight: "env(safe-area-inset-right)",
    paddingBottom: "env(safe-area-inset-bottom)",
  } as unknown as ViewStyle; // RN types don't accept strings here, but RN Web does

  const Container = Platform.OS === "web" ? View : SafeAreaView;

  return (
    <Container
      style={[
        styles.safeAreaView,
        { backgroundColor: theme.bg },
        Platform.OS === "web" && WEB_SAFE_AREA,
      ]}
      {...(Platform.OS !== "web" && { edges: ["top", "left", "right"] as const })}
    >
      {/* MAINTENANCE: the status bar is transparent (edge-to-edge), so the container's
    theme.bg shows through. Only the icon style (light/dark) is set here. */}
      <StatusBar
        barStyle={theme.barStyle}
        translucent={false} />
      <View style={styles.headerContainer}>
        <NavigationBar
          onPressMenu={() => setPopup("main")}
          onPressHistory={() => setPopup("history")}
        />
        <CalculatorScreen
          expression={formatExpression(resultString)}
          preview={formatExpression(shownPreview)}
        />
      </View>
      <View style={styles.footerContainer}>
        <CalculatorKeyboard onKeyPress={handleKeyPress} />
      </View>

      {/* Popups: only the one matching `popup` is visible */}
      <MainMenu
        visible={popup === "main"}
        onClose={closeAll}
        onOpenColors={() => setPopup("colors")}
      />
      <ColorsMenu visible={popup === "colors"} onClose={closeAll} onCloseSub={closeSubMenu} />
      <HistoryModal
        visible={popup === "history"}
        history={history}
        onClose={closeAll}
        onSelectEntry={handleSelectHistoryEntry}
        onClearHistory={clearHistory}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  safeAreaView: { flex: 1 },
  headerContainer: { flex: 4 },
  footerContainer: { flex: 6 },
});