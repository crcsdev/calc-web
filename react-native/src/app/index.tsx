import { HistoryButton, MenuButton } from "@/src/components/Buttons";
import {
    SYMBOL_TO_OPERATOR,
    appendKey,
    evaluateExpression,
    getLastOperatorAndOperand,
    isOperatorLike,
    previewExpression,
    tokenizeExpression,
} from "@/src/components/typeScript/MathOperations";
import { useKeyboardShortcuts } from "@/src/components/typeScript/UseKeyboardShortcuts";
import { CalculatorKeyboard } from "@/src/components/typeScriptXML/CalculatorKeyboard";
import { CalculatorScreen } from "@/src/components/typeScriptXML/CalculatorScreen";
import { ColorsMenu } from "@/src/components/typeScriptXML/ColorsMenu";
import { HistoryItem, HistoryModal } from "@/src/components/typeScriptXML/HistoryModal";
import { MainMenu } from "@/src/components/typeScriptXML/MainMenu";
import { useTheme } from "@/src/providers/ThemeProvider";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";
import { Platform, StatusBar, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HISTORY_STORAGE_KEY = "calc_history";

// null = calculator only. Only one popup can be visible at a time.
type Popup = null | "main" | "colors" | "history";

export default function CALC() {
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

        // After a result, an operator or "%" continues it; anything else starts fresh.
        if (resultConfirmation.current && button !== "=") {
            resultConfirmation.current = false;
            if (!isOperatorLike(button) && button !== "%") current = "0";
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

    const insets = useSafeAreaInsets();

    return (
        <View
            style={[
                styles.mainContainer,
                { backgroundColor: theme.bg, paddingTop: insets.top, paddingBottom: Platform.OS === 'ios' ? 0 : insets.bottom }]}
        >
            <StatusBar
                barStyle={theme.barStyle} />
            <View style={styles.headerContainer}>

                <View style={styles.navBar}>
                    <HistoryButton onPressHistory={() => setPopup("history")} />
                    <MenuButton onPressMenu={() => setPopup("main")} />
                </View>

                <CalculatorScreen
                    expression={tokenizeExpression(resultString)}
                    preview={tokenizeExpression(shownPreview)}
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
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: { flex: 1 },
    headerContainer: { flex: 4 },


    navBar: {
        justifyContent: "flex-end",
        paddingHorizontal: 10,
        flexDirection: "row",
        alignItems: "center",
        width: '100%',
        height: 70,
        gap: 10,
    },

    footerContainer: { flex: 6 },
});
