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
    return ['+', '-', '*', '/'].includes(value);
};

export function isDecimalPoint(value) {
    return [",", "."].includes(value);
};

export function addKey(key) {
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
    let preResult = "";
    let Expression;
    try { Expression = expressionResolver(entireExpression); }
    catch { Expression = entireExpression; }
    updateDisplay(Expression, preResult);
};
