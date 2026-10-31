import { Parser } from "expr-eval";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
// "." is grouped with the operators: it can't be typed right after one.
const OPERATOR_LIKE = ["+", "-", "*", "/", "."];

// Maps the display symbol back to the raw operator used in the expression.
export const SYMBOL_TO_OPERATOR: Record<string, string> = {
    "÷": "/",
    "×": "*",
};

export const isDigit = (ch?: string) => ch !== undefined && DIGITS.includes(ch);
export const isOperatorLike = (ch?: string) =>
    ch !== undefined && OPERATOR_LIKE.includes(ch);

// Returns the number the user is currently typing (after the last operator).
export const currentNumber = (expression: string) => {
    const match = expression.match(/[^+\-*/()]+$/);
    return match ? match[0] : "";
};

// Returns the last operator + operand (e.g. "+2"), or "" if none.
export const getLastOperatorAndOperand = (expression: string) => {
    const match = expression.match(/([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
    return match ? match[1] + match[2] : "";
};

// Adds thousand separators and swaps * and / for display symbols.
export const formatExpression = (expression: string) =>
    expression
        .replace(/\*/g, "×")
        .replace(/\//g, "÷")
        .replace(/\d+(?:\.\d*)?/g, (match) => {
            const [intPart, decPart] = match.split(".");
            const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            if (match.endsWith(".")) return groupedInt + ".";
            return decPart !== undefined ? `${groupedInt}.${decPart}` : groupedInt;
        });

const parser = new Parser();

// Evaluates an expression. Throws on invalid input.
export const evaluateExpression = (expression: string): string =>
    parser.evaluate(expression).toString();

// Live preview: returns "" while the expression is incomplete.
export const previewExpression = (expression: string): string => {
    try {
        return evaluateExpression(expression);
    } catch {
        return "";
    }
};

// Applies a typed key (digit, operator, "." or parenthesis) to the expression.
// Returns the same expression when the key is not allowed in that position.
export const appendKey = (expression: string, button: string): string => {
    const lastChar = expression.at(-1);

    if (button === ".") {
        if (currentNumber(expression).includes(".")) return expression;
        if (expression === "0") return "0.";
        const needsLeadingZero = ["+", "-", "*", "/", "("].includes(lastChar ?? "");
        return expression + (needsLeadingZero ? "0." : ".");
    }

    // "+"/"-" right after another "+"/"-" replaces it (e.g. "5+-" -> "5-").
    if ((button === "+" || button === "-") && (lastChar === "+" || lastChar === "-")) {
        return expression.slice(0, -1) + button;
    }

    // "*"/"/" right after an operator replaces it, collapsing a double if needed.
    if ((button === "*" || button === "/") && isOperatorLike(lastChar)) {
        const replaced = expression.slice(0, -1) + button;
        return isOperatorLike(replaced.at(-2))
            ? replaced.slice(0, -2) + replaced.at(-1)
            : replaced;
    }

    // Can't close a parenthesis right after an operator or an open parenthesis.
    if (button === ")" && (isOperatorLike(lastChar) || lastChar === "(")) {
        return expression;
    }

    // "(" right after a digit is only allowed to replace the initial "0".
    if (button === "(" && isDigit(lastChar)) {
        return expression === "0" ? "(" : expression;
    }

    // Digits can't be typed directly after a closing parenthesis.
    if (isDigit(button) && lastChar === ")") return expression;

    // Default: append, replacing the initial "0" placeholder.
    const next = (expression === "0" ? "" : expression) + button;

    // Guards against the expression starting with a lone invalid character.
    return ["/", "*", ".", ")"].includes(next) ? "0" : next;
};