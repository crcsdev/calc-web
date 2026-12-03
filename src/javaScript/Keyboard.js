import { addKey, cleanExpression, equalAction, isOperator, isNumber, removeLastKey, isDecimalPoint } from "./Math.js";
import { trashButton, backspaceButton } from "./Sgvs.js";

const keyboardContainer = document.getElementById('keyboardContainer');

export const keyboardKeys = [
    "( )", "%", "÷", "×", "7", "8", "9", "-", "4", "5", "6", "+", "1", "2", "3", "=", "0", ".", trashButton, backspaceButton
];

export function keyHandler(Key) {
    if (Key === backspaceButton) removeLastKey();
    if (Key === trashButton) cleanExpression();
    if (isDecimalPoint(Key)) addKey(".");
    if (isOperator(Key)) addKey(Key);
    if (isNumber(Key)) addKey(Key);
    if (Key === "=") equalAction();
    if (Key === "÷") addKey("/");
    if (Key === "×") addKey("*");
    if (Key === "( )") return;
    if (Key === "%") return;
};

export function injectKeys() {
    const keyboardKey = keyboardKeys.map((Key) => {
        const Button = document.createElement("button");
        Button.innerHTML = Key;
        Button.addEventListener("click", () => {
            keyHandler(Key);
        });
        return Button;
    });

    keyboardContainer.append(...keyboardKey);
};

document.addEventListener('keydown', (event) => {
    const Key = event.key;

    if (Key === "Delete" || Key === "Escape") keyHandler(trashButton);
    if (isNumber(Key) || isOperator(Key)) keyHandler(Key);
    if (Key === "Backspace") keyHandler(backspaceButton);
    if (Key === 'Enter' || Key === "=") keyHandler("=");
    if (Key === "(" || Key === ")") keyHandler("( )");
    if (Key === 'x' || Key === "X") keyHandler("*");
    if (isDecimalPoint(Key)) keyHandler(".");
});
