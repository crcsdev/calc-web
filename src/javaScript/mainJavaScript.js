// Variáveis

const expressionContainer = document.getElementById('expressionContainer');
const calculatorContainer = document.getElementById('calculatorContainer');
const preResultContainer = document.getElementById('preResultContainer');
const keyboardContainer = document.getElementById('keyboardContainer');
const displayContainer = document.getElementById('displayContainer');
const headerContainer = document.getElementById('headerContainer');
const htmlDocument = document.documentElement;

let historyStorage = "";
let Expression = "0"
let preResult = "";

// Svgs

const historyButton = `
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-rotate-ccw-clock preview-icon">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
    </svg >
`;

const themeButton = `
    <svg xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-sun-moon preview-icon">
        <path d="M12 2v2" />
        <path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" /><path d="M16 12a4 4 0 0 0-4-4" />
        <path d="m19 5-1.256 1.256" /><path d="M20 12h2" />
    </svg>
`;

const trashButton = `
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-trash preview-icon">
        <path d="M10 11v6"/><path d="M14 11v6"/>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
        <path d="M3 6h18"/>
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
    </svg>
`;

const backspaceButton = `
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-delete preview-icon">
        <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/>
        <path d="m12 9 6 6"/>
        <path d="m18 9-6 6"/>
    </svg>
`;

// Display

function resetDisplay() {
    Expression = "0";
    preResult = "";
};

function updateDisplay() {
    expressionContainer.innerHTML = Expression;
    preResultContainer.innerHTML = preResult;
};

// Buttons

const keyboardKeys = [
    "( )", "%", "÷", "×",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", trashButton,
    backspaceButton
];

function buttonHandler(button) {
    if (button === themeButton) {
        const themeIdentifier = htmlDocument.getAttribute("data-theme") === "dark";
        if (themeIdentifier) {
            htmlDocument.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
        } else if (!themeIdentifier) {
            htmlDocument.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        }
    }
};

function keyHandler(key) {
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
        resetDisplay();
    } else if (key === backspaceButton) {
        Expression = Expression.slice(0, -1);
        if (Expression === "") Expression = "0";
    } else {
        if (Expression === "0") Expression = "";
        Expression += key;
    }

    updateDisplay();
}

function injectButtons() {
    const headerButton = [
        historyButton,
        themeButton
    ].map((Svg) => {
        const Button = document.createElement("button");
        Button.innerHTML = Svg;
        Button.addEventListener("click", () => {
            buttonHandler(Svg);
        });
        return Button;
    });

    const keyboardKey = keyboardKeys.map((Key) => {
        const Button = document.createElement("button");
        Button.innerHTML = Key;
        Button.addEventListener("click", () => {
            keyHandler(Key);
        });
        return Button;
    });

    headerContainer.append(...headerButton);
    keyboardContainer.append(...keyboardKey);
};

// Popups

const Popups = [
    {
        popupId: "historyPopup",
        popupTitle: "History",
        popupContent: historyStorage,
    }
]

function injectPopups(popupId) {
    if (Popups[{ popupId }].includes(popupId)) { }
};

// Chamadas de Funções

injectButtons();
updateDisplay();
