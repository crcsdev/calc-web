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

export function keyHandler(Key) {
    if (!keyboardKeys.includes(Key)) {
        return;
    }

    if (Key === "=") {
        return;
    } else if (Key === "( )") {
        return;
    } else if (Key === "%") {
        return;
    } else if (Key === trashButton) {
        cleanExpression();
    } else if (Key === backspaceButton) {
        removeLastKey();
    } else {
        addKey(Key);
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
