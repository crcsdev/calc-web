import {
    SYMBOL_TO_OPERATOR,
    appendKey,
    evaluateExpression,
    formatExpression,
    getLastOperatorAndOperand,
    isOperatorLike,
    previewExpression,
} from "@/src/typeScript/MathOperations";
import { useKeyboardShortcuts } from "@/src/typeScript/UseKeyboardShortcuts";
import { AboutCalc } from "@/src/typeScriptXML/AboutCalc";
import { CalculatorKeyboard } from "@/src/typeScriptXML/CalculatorKeyboard";
import { CalculatorScreen } from "@/src/typeScriptXML/CalculatorScreen";
import { useTheme } from "@/src/typeScriptXML/ColorScripts";
import { ColorsMenu } from "@/src/typeScriptXML/ColorsMenu";
import { HistoryItem, HistoryModal } from "@/src/typeScriptXML/HistoryModal";
import { MainMenu } from "@/src/typeScriptXML/MainMenu";
import { MathBasics } from "@/src/typeScriptXML/MathBasics";
import { NavigationBar } from "@/src/typeScriptXML/NavigationBar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HISTORY_STORAGE_KEY = "calc_history";

export const CalculatorBody = () => {
    const { theme } = useTheme();
    const [resultString, setResultString] = useState("0");
    const [history, setHistory] = useState<HistoryItem[]>([]);

    // Menu modals visibility states
    const [isMainMenuVisible, setIsMainMenuVisible] = useState(false);
    const [isColorsMenuVisible, setIsColorsMenuVisible] = useState(false);
    const [isAboutVisible, setIsAboutVisible] = useState(false);
    const [isMathBasicsVisible, setIsMathBasicsVisible] = useState(false);
    const [isHistoryVisible, setIsHistoryVisible] = useState(false);

    const isModalOpen =
        isMainMenuVisible ||
        isColorsMenuVisible ||
        isAboutVisible ||
        isMathBasicsVisible ||
        isHistoryVisible;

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

    // Physical keyboard, Ctrl+C and paste (web only), off while a modal is open.
    useKeyboardShortcuts({
        onKey: handleKeyPress,
        getText: () => expressionRef.current,
        enabled: !isModalOpen,
    });

    return (
        <SafeAreaView
            style={[styles.safeAreaView, { backgroundColor: theme.bg }]}
            edges={["top", "left", "right"]}
        >
            <StatusBar barStyle={theme.barStyle} backgroundColor={theme.bg} />
            <View style={styles.headerContainer}>
                <NavigationBar
                    onPressMenu={() => setIsMainMenuVisible(true)}
                    onPressHistory={() => setIsHistoryVisible(true)}
                />
                <CalculatorScreen
                    expression={formatExpression(resultString)}
                    preview={formatExpression(shownPreview)}
                />
            </View>
            <View style={styles.footerContainer}>
                <CalculatorKeyboard onKeyPress={handleKeyPress} />
            </View>

            {/* Popups & Menus */}
            <MainMenu
                visible={isMainMenuVisible}
                onClose={() => setIsMainMenuVisible(false)}
                onOpenColors={() => setIsColorsMenuVisible(true)}
                onOpenAbout={() => setIsAboutVisible(true)}
                onOpenMathBasics={() => setIsMathBasicsVisible(true)}
            />
            <ColorsMenu
                visible={isColorsMenuVisible}
                onClose={() => setIsColorsMenuVisible(false)}
            />
            <AboutCalc visible={isAboutVisible} onClose={() => setIsAboutVisible(false)} />
            <MathBasics
                visible={isMathBasicsVisible}
                onClose={() => setIsMathBasicsVisible(false)}
            />
            <HistoryModal
                visible={isHistoryVisible}
                history={history}
                onClose={() => setIsHistoryVisible(false)}
                onSelectEntry={handleSelectHistoryEntry}
                onClearHistory={clearHistory}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeAreaView: { flex: 1 },
    headerContainer: { flex: 3, flexDirection: "row" },
    footerContainer: { flex: 7 },
});