import { Parser } from "expr-eval";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
// "." is grouped with the operators: it can't be typed right after one.
const OPERATOR_LIKE = ["+", "-", "*", "/", "."];

// Counts unmatched open parentheses in the expression (how many "(" lack a ")").
export const countUnclosedParens = (expression: string): number => {
    let count = 0;
    for (const ch of expression) {
        if (ch === "(") count++;
        else if (ch === ")") count--;
    }
    return Math.max(0, count);
};

// Expands "%" into "/100" for evaluation.
// e.g. "50%" → "50/100", "200+50%" → "200+50/100"
export const expandPercent = (expression: string): string =>
    expression.replace(/%/g, "/100");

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
    const match = expression.match(/[^+\-*/()%]+$/);
    return match ? match[0] : "";
};

// Returns the last operator + operand (e.g. "+2"), or "" if none.
export const getLastOperatorAndOperand = (expression: string) => {
    const match = expression.match(/([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/);
    return match ? match[1] + match[2] : "";
};

// Formata um número individual limitando os decimais visíveis
const formatNumberToken = (numStr: string, maxDecimals: number = 8): string => {
    const [intPart, decPart] = numStr.split(".");

    // Aplica o separador de milhar na parte inteira
    const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    // Mantém o ponto se o usuário acabou de digitá-lo (ex: "3.")
    if (numStr.endsWith(".")) return groupedInt + ".";

    if (decPart !== undefined) {
        // Se a quantidade de dígitos passar do limite, trunca ou arredonda a exibição
        const truncatedDec = decPart.slice(0, maxDecimals);
        return `${groupedInt}.${truncatedDec}`;
    }

    return groupedInt;
};

// Transforma a expressão em tokens (bloquinhos que não devem ser divididos)
export const tokenizeExpression = (expression: string): string[] => {
    if (!expression) return [];

    // Regex que separa números (incluindo decimais e sinal negativo inicial/após operador),
    // operadores, parênteses e o símbolo "%"
    const tokenRegex = /(?:(?<=^|[\+\-\*\/\(])-\d+(?:\.\d*)?|\d+(?:\.\d*)?|[\+\-\*\/\(\)%])/g;
    const rawTokens = expression.match(tokenRegex) || [];

    return rawTokens.map((token) => {
        // Substituição visual de operadores
        if (token === "*") return "×";
        if (token === "/") return "÷";

        // Se for um número (positivo ou negativo)
        if (/^-?\d/.test(token)) {
            const isNegative = token.startsWith("-");
            const cleanNum = isNegative ? token.slice(1) : token;
            const formatted = formatNumberToken(cleanNum);

            // Retorna o número formatado mantendo o sinal
            return isNegative ? `-${formatted}` : formatted;
        }

        return token;
    });
};

// Adiciona caractere invisível de não-quebra (\uFEFF) entre os caracteres do número/sinal
export const formatExpressionNoBreak = (expression: string): string => {
    const tokens = tokenizeExpression(expression);

    return tokens
        .map((token) => {
            // Se for número ou número negativo, junta seus caracteres com Zero-Width No-Break Space
            if (/^-?\d/.test(token)) {
                return token.split("").join("\uFEFF");
            }
            return token;
        })
        .join("");
};

const parser = new Parser();

// Evaluates an expression (expanding "%" first). Throws on invalid input.
export const evaluateExpression = (expression: string): string =>
    parser.evaluate(expandPercent(expression)).toString();

// Live preview: returns "" while the expression is incomplete.
export const previewExpression = (expression: string): string => {
    try {
        return evaluateExpression(expression);
    } catch {
        return "";
    }
};

// Applies a typed key (digit, operator, ".", "%", or parenthesis) to the expression.
// Returns the same expression when the key is not allowed in that position.
export const appendKey = (expression: string, button: string): string => {
    const lastChar = expression.at(-1);

    if (button === ".") {
        if (currentNumber(expression).includes(".")) return expression;
        if (expression === "0") return "0.";
        const needsLeadingZero = ["+", "-", "*", "/", "("].includes(lastChar ?? "");
        return expression + (needsLeadingZero ? "0." : ".");
    }

    // "%": only allowed after a digit or closing parenthesis, and not doubled.
    if (button === "%") {
        if (lastChar === "%" || lastChar === undefined) return expression;
        if (!isDigit(lastChar) && lastChar !== ")") return expression;
        return expression === "0" ? "0" : expression + "%";
    }

    // "( )": smart toggle — open if balanced or unclosed < 1, close otherwise.
    if (button === "( )") {
        const unclosed = countUnclosedParens(expression);
        // Open a new parenthesis
        if (unclosed === 0 || isOperatorLike(lastChar) || lastChar === "(") {
            // Replace the initial "0" placeholder with "("
            if (expression === "0") return "(";
            // Don't open right after a digit/close paren without an operator
            if (isDigit(lastChar) || lastChar === ")" || lastChar === "%") return expression;
            return expression + "(";
        }
        // Close — only when there's something inside (not right after an open paren)
        if (lastChar === "(") return expression;
        return expression + ")";
    }

    // "+"/"-" right after another "+"/"-" replaces it (e.g. "5+-" → "5-").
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

    // Digit after "%" or ")" auto-inserts multiplication (e.g. 10%2 → 10%*2).
    if (isDigit(button) && (lastChar === "%")) {
        return expression + "*" + button;
    }

    // Default: append, replacing the initial "0" placeholder.
    const next = (expression === "0" ? "" : expression) + button;

    // Guards against the expression starting with a lone invalid character.
    return ["/", "*", ".", ")"].includes(next) ? "0" : next;
};