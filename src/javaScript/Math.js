import { updateDisplay } from "./Display.js";

export let entireExpression = "0";
export let Result;

export function expressionResolver(Expression) {
    let resolverResult;
    try {
        resolverResult = Function(`"use strict"; return (${Expression});`)();
    } catch {
        throw new Error('INVALID_EXPRESSION'); // Erros de Sintaxe
    }
    if (!Number.isFinite(resolverResult)) throw new Error('INVALID_RESULT'); // Para 1/0, 0/0 etc
    resolverResult = Number(resolverResult.toPrecision(12)); // Corrige o ponto flutuante
    return resolverResult;
};

export function isNumber(value) {
    return /^[0-9]$/.test(value);
};

export function isOperator(value) {
    return ['+', '-', '*', '/', '%', '^'].includes(value);
};

export function isDecimalPoint(value) {
    return [",", "."].includes(value);
};

export function getExpressionLastChar() {
    return entireExpression[entireExpression.length - 1];
}

export function getExpressionPenultimateChar() {
    return entireExpression[entireExpression.length - 2];
}

export function addKey(key) {
    if ((isOperator(key) && (getExpressionLastChar() === key || getExpressionLastChar() === "0"))) return;
    if (isOperator(key) && isOperator(getExpressionLastChar())) removeLastKey();

    entireExpression === "0" ? entireExpression = key : entireExpression += key;
    dealWithExpression(entireExpression);
};

export function cleanExpression() {
    entireExpression = "0";
    Result = "";
    updateDisplay(entireExpression, Result);
};

export function removeLastKey() {
    entireExpression = entireExpression.slice(0, -1);
    if (entireExpression === "") entireExpression = "0";
    dealWithExpression(entireExpression);
};

export function dealWithExpression(Expression) {
    let preResult = "";
    if (!/^-?\d+(\.\d+)?$/.test(Expression))
        try { preResult = expressionResolver(Expression); }
        catch { preResult = ""; }
    updateDisplay(Expression, preResult);
};

export function equalAction() {
    try { Result = expressionResolver(entireExpression); }
    catch { return; }
    updateDisplay(Result, "");
    entireExpression = Result;
    Result = "";
};
