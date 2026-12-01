import { trashButton, backspaceButton } from "./Sgvs.js";
import { addKey, cleanExpression, removeLastKey } from "./Math.js";

const keyboardContainer = document.getElementById('keyboardContainer');

export const keyboardKeys = [
    "( )", "%", "÷", "×",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", trashButton,
    backspaceButton
];

export function keyHandler(key) {
    if (!keyboardKeys.includes(key)) {
        return;
    }

    if (key === "=") {
        return;
    } else if (key === "( )") {
        return;
    } else if (key === "%") {
        return;
    } else if (key === trashButton) {
        cleanExpression();
    } else if (key === backspaceButton) {
        removeLastKey();
    } else {
        addKey(key);
    }
}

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
