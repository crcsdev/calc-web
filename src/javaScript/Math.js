import { updateDisplay } from "./Display.js";

export let entireExpression = "0";

export function isNumber(value) {
    return /^[0-9]$/.test(value);
};

export function isOperator(value) {
    return [ '+', '-', '*', '/' ].includes(value);
};

export function isDecimalPoint(value) {
    return [ ",", "." ].includes(value);
};

export function addKey(key) {
    entireExpression === "0" ? entireExpression = key : entireExpression += key;
    dealWithExpression(entireExpression);
};

export function cleanExpression() {
    entireExpression = "0";
    dealWithExpression(entireExpression);
};

export function removeLastKey() {
    entireExpression = entireExpression.slice(0, -1);
    if (entireExpression === "") entireExpression = "0";
    dealWithExpression(entireExpression);
};

export function dealWithExpression(Expression) {
    let Result = "";
    updateDisplay(Expression, Result);
};
