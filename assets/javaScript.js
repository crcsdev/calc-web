if ('serviceWorker' in navigator) {
    const promise = navigator.serviceWorker.register('serviceWorker.js');
    promise.then((registration) => {
        console.log('Service Worker registered:', registration);
    });
    promise.catch((error) => {
        console.log('Service Worker error:', error);
    });
};

// SCHEME OF COLORS

function setColors(colorScheme) {
    document.documentElement.setAttribute("data-theme", colorScheme);
    const rootStyle = getComputedStyle(document.documentElement);
    const actualBgColor = rootStyle.getPropertyValue('--bg');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor && actualBgColor) {
        metaThemeColor.setAttribute('content', actualBgColor);
    }
    localStorage.setItem('colorScheme', colorScheme);
    closePopup();
}

// Calculator LOGIC

const pResult = document.getElementById('pResult');
const divide = document.getElementById('divide');
const pSpam = document.getElementById('pSpam');
const mul = document.getElementById('mul');
const bEq = document.getElementById('bEq').textContent;
const aC = document.getElementById('aC').textContent;
const c = document.getElementById('c').textContent;

let resultConfirmation = false;
let resultString;

function resultCleaner() {
    resultString = '0';
    spamString = '';
    pResult.innerHTML = resultString;
    pSpam.innerHTML = spamString;
    fitResult();
} // HELPER TO CLEAN THE RESULT AND SPAM

resultCleaner();

function currentNumber() {
    const match = resultString.match(/[^+\-*/()]+$/);
    return match ? match[0] : "";
} // HELPER TO CATCH THE NUMBERS AFTER THE LAST OPERATOR

function fitResult() {
    const minSize = 2;
    const maxSize = 7;
    let size = maxSize;
    pResult.style.fontSize = `${size}vh`;
    while (pResult.scrollWidth > pResult.clientWidth && size > minSize) {
        size -= 0.2;
        pResult.style.fontSize = `${size}vh`;
    }
} // HELPER TO REDUCE THE RESULT FONT SIZE

function formatExpression(expression) {
    fitResult();
    return expression
        .replace(/\*/g, "×")
        .replace(/\//g, "÷")
        .replace(/\d+(?:\.\d*)?/g, match => {
            if (match.endsWith(".")) {
                return Number(match.slice(0, -1)).toLocaleString(undefined)
                    + (1.1).toLocaleString(undefined).replace(/\d/g, "")[0];
            }
            return Number(match).toLocaleString(undefined);
        });
} // HELPER TO FORMAT EXPRESSIONS

let lastOperatorAndOperand = '';
function getLastOperatorAndOperand(expression) {
    // Regex Breakdown:
    // ([\+\-\*\/\÷\×])  -> Capture group 1: Matches the last operator
    // \s*               -> Optional spaces
    // (-?\d+(?:\.\d+)?) -> Capture group 2: Matches the last number (handles decimals and negative signs)
    // \s*$              -> Optional trailing spaces at the end of string
    const regex = /([\+\-\*\/\÷\×])\s*(-?\d+(?:\.\d+)?)\s*$/;
    const match = expression.match(regex);
    if (match) {
        lastOperatorAndOperand = match[1] + match[2];
    };
    return;
}

let resolvedExpression = '';
function arithmeticOperations(expression) {
    resultString = Function(`"use strict"; return (${expression})`)();
    resultString = resolvedExpression = resultString.toString();
    pSpam.innerHTML = '';
    pResult.innerHTML = formatExpression(resultString);
    resultConfirmation = true;
}

function resultForSpam(expression) {
    let spamString = '';
    spamString = Function(`"use strict"; return (${expression})`)();
    spamString = spamString.toString();
    pSpam.innerHTML = formatExpression(spamString);
}

document.querySelectorAll('.buttons').forEach((itm) => {
    itm.addEventListener('click', () => {
        if (itm.textContent === "÷") {
            showWhatAreClicked("/");
        } else if (itm.textContent === "×") {
            showWhatAreClicked("*");
        } else { showWhatAreClicked(itm.textContent); }
    });
})

function showWhatAreClicked(button) {
    const isNumber = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(button);
    const isOperator = ['/', '*', '.', '-', '+'].includes(button);
    if (resultConfirmation) {
        if (isOperator) {
            resultConfirmation = false;
        }
        if (!isOperator && button !== bEq) {
            resultConfirmation = false;
            resultCleaner();
        }
    }
    if (button === bEq) {
        if (resultString === resolvedExpression) {
            resultString = resultString + lastOperatorAndOperand;
            arithmeticOperations(resultString);
        } else {
            getLastOperatorAndOperand(resultString);
            arithmeticOperations(resultString);
        }
    } else if (button === c) {
        resultString = resultString.slice(0, -1);
        if (resultString === '') {
            resultCleaner();
            return;
        }
        pResult.innerHTML = formatExpression(resultString);
        resultForSpam(resultString);
    } else if (button === aC) {
        resultCleaner();
    } else if (button === ".") {
        const number = currentNumber();
        if (number.includes(".")) {
            return;
        }
        if (
            resultString === "0" ||
            ['+', '-', '*', '/', '('].includes(resultString.at(-1))
        ) {
            resultString += "0.";
        } else {
            resultString += ".";
        }
        pResult.innerHTML = formatExpression(resultString);
        resultForSpam(resultString);
        return;
    } else if ((button === '-' ||
        button === '+') &&
        (resultString[resultString.length - 1] === '-' ||
            resultString[resultString.length - 1] === '+')) {
        resultString = resultString.slice(0, -1);
        resultString = resultString + button;
        pResult.innerHTML = formatExpression(resultString);
        resultForSpam(resultString);
    } else if ((button === '/' ||
        button === '*' ||
        button === '.') &&
        (resultString[resultString.length - 1] === '/' ||
            resultString[resultString.length - 1] === '*' ||
            resultString[resultString.length - 1] === '-' ||
            resultString[resultString.length - 1] === '+' ||
            resultString[resultString.length - 1] === '.')) {
        resultString = resultString.slice(0, -1);
        resultString = resultString + button;
        if ((button === '/' ||
            button === '*' ||
            button === '.') &&
            (resultString[resultString.length - 2] === '/' ||
                resultString[resultString.length - 2] === '*' ||
                resultString[resultString.length - 2] === '-' ||
                resultString[resultString.length - 2] === '+' ||
                resultString[resultString.length - 2] === '.')) {
            resultString = resultString.slice(0, -1);
        }
        pResult.innerHTML = formatExpression(resultString);
        resultForSpam(resultString);
    } else if (button === ')' &&
        (resultString[resultString.length - 1] === '/' ||
            resultString[resultString.length - 1] === '*' ||
            resultString[resultString.length - 1] === '-' ||
            resultString[resultString.length - 1] === '+' ||
            resultString[resultString.length - 1] === '.' ||
            resultString[resultString.length - 1] === '(')) {
        return;
    } else if (button === '(' &&
        (resultString[resultString.length - 1] === '0' ||
            resultString[resultString.length - 1] === '1' ||
            resultString[resultString.length - 1] === '2' ||
            resultString[resultString.length - 1] === '3' ||
            resultString[resultString.length - 1] === '4' ||
            resultString[resultString.length - 1] === '5' ||
            resultString[resultString.length - 1] === '6' ||
            resultString[resultString.length - 1] === '7' ||
            resultString[resultString.length - 1] === '8' ||
            resultString[resultString.length - 1] === '9')) {
        if (resultString === '0') {
            resultString = '(';
            pResult.innerHTML = formatExpression(resultString);
            resultForSpam(resultString);
            return;
        }
    } else if (isNumber && resultString[resultString.length - 1] === ')') {
        return;
    } else {
        if (resultString === '0') {
            resultString = '';
        }
        resultString = resultString + button;
        if (resultString === '/' || resultString === '*' || resultString === '.' || resultString === ')') {
            resultString = '0';
        }
        pResult.innerHTML = formatExpression(resultString);
        resultForSpam(resultString);
    }
}

// Keyboard LOGIC

document.addEventListener('keydown', function pressedButton(event) {
    if (event.key === 'Enter') {
        showWhatAreClicked(bEq);
        return;
    }
    if (event.key === 'Delete' || event.key === 'Escape') {
        showWhatAreClicked(aC);
        return;
    }
    if (event.key === 'Backspace') {
        showWhatAreClicked(c);
        return;
    }
    if (event.key === '/') {
        showWhatAreClicked('/');
        return;
    }
    if (event.key === '*' || event.key === 'x' || event.key === 'X') {
        showWhatAreClicked('*');
        return;
    }
    if (event.key === '.' || event.key === ',') {
        showWhatAreClicked('.');
        return;
    }
    document.querySelectorAll('.buttons').forEach((key) => {
        if (event.key === key.textContent) {
            showWhatAreClicked(key.textContent);
        }
    })
});

// POPUPS

const mainMenu = document.getElementById('mainMenu');
const colorCards = document.getElementById('colorCards');
const mathExplanations = document.getElementById('mathExplanations');
const menuButton = document.getElementById('menuButton');

function openPopup(popupId, event) {
    event.stopPropagation();
    if (popupId === 'mainMenu') {
        if (mainMenu.style.display === 'block') {
            closePopup();
        } else {
            mainMenu.style.display = 'block';
            menuButton.style.transform = 'rotate(90deg)';
        }
    } else if (popupId === 'mathExplanations') {
        mathExplanations.style.display = 'block';
        menuButton.style.transform = 'rotate(90deg)';
    } else if (popupId === 'colorCards') {
        colorCards.style.display = 'block';
        menuButton.style.transform = 'rotate(90deg)';
    }
}

function closePopup() {
    const isOpen = mainMenu.style.display === 'block' ||
        colorCards.style.display === 'block' ||
        mathExplanations.style.display === 'block';
    if (isOpen) {
        mathExplanations.style.display = 'none';
        colorCards.style.display = 'none';
        mainMenu.style.display = 'none';
        menuButton.style.transform = '';
    }
}

document.addEventListener('click', (event) => {
    const clickingInMainMenu = mainMenu.contains(event.target);
    const clickingInColorCards = colorCards.contains(event.target);
    const clickingInMathExplanations = mathExplanations.contains(event.target);
    if (!clickingInMainMenu && !clickingInColorCards && !clickingInMathExplanations) {
        closePopup();
    }
})