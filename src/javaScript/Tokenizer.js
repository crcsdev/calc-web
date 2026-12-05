import { isNumber, isOperator, isDecimalPoint } from "./Math.js";

// crypto.randomUUID(); // Gera um id único
export let tokenIdHelper = 0;

export function tokenIdGenerator() {
    tokenIdHelper++;
    return tokenIdHelper;
};

export function tokenTypeIdentifier(value) {
    if (isOperator(value)) return "OPERATOR";
    if (isNumber(value)) return "NUMBER";
    if (value === ".") return "DECIMAL";
    if (value === "(") return "LPR";
    if (value === ")") return "RPR";
    return null;
};

export function tokenizeExpression(Expression) {
    const Tokens = [];
    let index = 0;

    while (index < Expression.length) {
        const character = Expression[index];

        if (/\s/.test(character)) {
            index++;
            continue;
        }

        if (isNumber(character) || character === ".") {
            let decimalCount = 0;
            let number = "";

            while (
                index < Expression.length &&
                (isNumber(Expression[index]) ||
                    Expression[index] === ".")
            ) {
                if (Expression[index] === ".") decimalCount++;
                if (decimalCount > 1) throw new Error("INVALID_DECIMAL");
                number += Expression[index];
                index++;
            }

            Tokens.push({
                tokenId: tokenIdGenerator(),
                Type: "NUMBER",
                tokenValue: number
            });

            continue;
        }

        let Type = tokenTypeIdentifier(character);
        if (!Type) throw new Error("INVALID_TOKEN");
        let tokenType = Type;

        if (character === "-") {
            const previousToken = Tokens[Tokens.length - 1];

            tokenType = !previousToken ||
                ["OPERATOR", "LPR"].includes(previousToken.Type) ?
                "UNARY_OPERATOR" : "OPERATOR";
        }

        Tokens.push({
            tokenId: tokenIdGenerator(),
            Type: tokenType,
            tokenValue: character
        });

        index++;
    }

    return Tokens;
};
