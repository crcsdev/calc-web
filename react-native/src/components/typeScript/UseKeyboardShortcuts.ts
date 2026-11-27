import { useEffect, useRef } from "react";
import { Platform } from "react-native";

interface KeyboardShortcutsOptions {
    onKey: (key: string) => void; // same handler the on-screen keyboard uses
    getText: () => string;        // text copied with Ctrl+C
    enabled?: boolean;            // false while a modal is open
}

// Physical keys that map to a different calculator key.
const KEY_ALIASES: Record<string, string> = {
    Enter: "=",
    Delete: "AC",
    Escape: "AC",
    Backspace: "C",
    x: "*",
    X: "*",
    ",": ".",
    // Parentheses from physical keyboard map to the smart "( )" toggle
    "(": "( )",
    ")": "( )",
};

// Keys that pass through unchanged.
const DIRECT_KEYS = new Set("0123456789+-*/%.".split(""));

// Returns the calculator key for a physical key, or undefined if it is not used.
const toCalculatorKey = (key: string) =>
    KEY_ALIASES[key] ?? (DIRECT_KEYS.has(key) ? key : undefined);

// Web only: physical keyboard, Ctrl+C and paste support.
export const useKeyboardShortcuts = ({
    onKey,
    getText,
    enabled = true,
}: KeyboardShortcutsOptions) => {
    // Refs keep the listeners attached once while always calling the latest values.
    const onKeyRef = useRef(onKey);
    const getTextRef = useRef(getText);
    const enabledRef = useRef(enabled);
    onKeyRef.current = onKey;
    getTextRef.current = getText;
    enabledRef.current = enabled;

    useEffect(() => {
        if (Platform.OS !== "web") return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (!enabledRef.current) return;

            if (event.ctrlKey || event.metaKey) {
                if (event.key.toLowerCase() === "c") {
                    navigator.clipboard?.writeText(getTextRef.current()).catch(console.error);
                }
                return; // leave other shortcuts (Ctrl+V, Ctrl+R...) to the browser
            }

            const key = toCalculatorKey(event.key);
            if (!key) return;

            event.preventDefault(); // stops "/" quick find and Enter on focused buttons
            onKeyRef.current(key);
        };

        const handlePaste = (event: ClipboardEvent) => {
            if (!enabledRef.current) return;

            const pasted = event.clipboardData?.getData("text") ?? "";
            pasted
                .replace(/[^0-9.+\-*/()%]/g, "")
                .split("")
                .forEach((char) => onKeyRef.current(char));
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("paste", handlePaste);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("paste", handlePaste);
        };
    }, []);
};
