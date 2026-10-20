import {
  SYMBOL_TO_OPERATOR,
  appendKey,
  evaluateExpression,
  formatExpression,
  getLastOperatorAndOperand,
  isOperatorLike,
  previewExpression,
} from "@/src/typeScript/mathOperations";
import { useKeyboardShortcuts } from "@/src/typeScript/useKeyboardShortcuts";
import { CalculatorKeyboard } from "@/src/typeScriptXML/CalculatorKeyboard";
import { CalculatorScreen } from "@/src/typeScriptXML/CalculatorScreen";
import { NavigationBar } from "@/src/typeScriptXML/NavigationBar";
import { useRef, useState } from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const CalculatorBody = () => {
    const [resultString, setResultString] = useState("0");

    // Refs: they don't affect rendering.
    const resultConfirmation = useRef(false); // true right after "="
    const resolvedExpression = useRef(""); // last computed result
    const lastOperation = useRef(""); // e.g. "+2", repeated by pressing "=" again

    // Derived value: hidden when it would just repeat the expression.
    const preview = previewExpression(resultString);
    const shownPreview = preview === resultString ? "" : preview;

    const handleEquals = () => {
        let expression = resultString;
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
            setResultString(result);
        } catch {
            // Incomplete expression: do nothing.
        }
    };

    const handleKeyPress = (key: string) => {
        const button = SYMBOL_TO_OPERATOR[key] ?? key; // "÷" -> "/", "×" -> "*"
        let current = resultString;

        // After a result, an operator continues it; anything else starts fresh.
        if (resultConfirmation.current && button !== "=") {
            resultConfirmation.current = false;
            if (!isOperatorLike(button)) current = "0";
        }

        if (button === "=") return handleEquals();
        if (button === "AC") return setResultString("0");
        if (button === "C") return setResultString(current.slice(0, -1) || "0");

        setResultString(appendKey(current, button));
    };

    // Physical keyboard, Ctrl+C and paste (web only).
    useKeyboardShortcuts({ onKey: handleKeyPress, getText: () => resultString });

    return (
        <SafeAreaView style={styles.safeAreaView} edges={["top", "left", "right"]}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.headerContainer}>
                <NavigationBar />
                <CalculatorScreen
                    expression={formatExpression(resultString)}
                    preview={formatExpression(shownPreview)}
                />
            </View>
            <View style={styles.footerContainer}>
                <CalculatorKeyboard onKeyPress={handleKeyPress} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeAreaView: { flex: 1 },
    headerContainer: { flex: 3, flexDirection: "row" },
    footerContainer: { flex: 7 },
});