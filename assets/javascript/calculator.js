// Calculator LOGIC

const pResult = document.getElementById('pResult');
const divide = document.getElementById('divide');
const pSpam = document.getElementById('pSpam');
const mul = document.getElementById('mul');
const bEq = document.getElementById('bEq').textContent;
const aC = document.getElementById('aC').textContent;
const c = document.getElementById('c').textContent;

// Character groups reused across the validation rules below.
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
// '.' is grouped with the arithmetic operators because it follows the same
// "can't type it right after another operator" rule as +, -, *, /.
const OPERATOR_LIKE = ['+', '-', '*', '/', '.'];

const isDigit = (ch) => DIGITS.includes(ch);
const isOperatorLike = (ch) => OPERATOR_LIKE.includes(ch);

let resultConfirmation = false;
let resultString;

function resultCleaner() {
    resultString = '0';
    pResult.innerHTML = resultString;
    pSpam.innerHTML = '';
    fitResult();
} // HELPER TO CLEAN THE RESULT AND SPAM

resultCleaner();

function currentNumber() {
    // Returns the digits typed after the last operator (the "number" the user is currently building).
    const match = resultString.match(/[^+\-*/()]+$/);
    return match ? match[0] : "";
} // HELPER TO CATCH THE NUMBERS AFTER THE LAST OPERATOR

function fitResult() {
    // Shrinks the font until the result fits on one line, down to a minimum readable size.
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
    // Pure text transform: turns the raw expression ("2*3") into the display
    // version ("2×3"), adding locale-aware thousands/decimal separators.
    // No DOM side effects here -- fitResult() must run AFTER the new text
    // is actually on screen, otherwise it measures the stale content.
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

function renderAndPreview() {
    // Single place that pushes resultString to the screen and refreshes the live preview.
    pResult.innerHTML = formatExpression(resultString);
    fitResult(); // must run AFTER the new text is on screen, not before
    resultForSpam(resultString);
}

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
    }
}

let resolvedExpression = '';
function arithmeticOperations(expression) {
    resultString = Function(`"use strict"; return (${expression})`)();
    resultString = resolvedExpression = resultString.toString();
    pSpam.innerHTML = '';
    pResult.innerHTML = formatExpression(resultString);
    addToHistory(expression, resultString);
    fitResult(); // must run AFTER the new text is on screen, not before
    resultConfirmation = true;
}

function resultForSpam(expression) {
    // Live preview of the result while the expression is still being typed.
    // An incomplete expression (e.g. "2*" right after deleting the last digit)
    // throws a SyntaxError -- there's simply no preview to show yet in that case.
    try {
        const spamValue = Function(`"use strict"; return (${expression})`)();
        pSpam.innerHTML = formatExpression(spamValue.toString());
    } catch (error) {
        pSpam.innerHTML = '';
    }
}

// Maps the display symbol back to the raw operator character used in resultString.
const SYMBOL_TO_OPERATOR = { '÷': '/', '×': '*' };

document.querySelectorAll('.buttons').forEach((itm) => {
    itm.addEventListener('click', () => {
        const symbol = itm.textContent;
        showWhatAreClicked(SYMBOL_TO_OPERATOR[symbol] ?? symbol);
    });
})

function handleEquals() {
    if (resultString === resolvedExpression) {
        // Pressing "=" again on an already-resolved result repeats the last operation
        // (e.g. "2+2=" then "=" again keeps adding 2).
        resultString += lastOperatorAndOperand;
    } else {
        getLastOperatorAndOperand(resultString);
    }
    arithmeticOperations(resultString);
}

function handleBackspace() {
    resultString = resultString.slice(0, -1);
    if (resultString === '') {
        resultCleaner();
        return;
    }
    renderAndPreview();
}

function handleDecimalPoint() {
    if (currentNumber().includes('.')) return; // the current number already has a decimal point

    const lastChar = resultString.at(-1);
    const needsLeadingZero = resultString === '0' || ['+', '-', '*', '/', '('].includes(lastChar);
    resultString += needsLeadingZero ? '0.' : '.';
    renderAndPreview();
}

function showWhatAreClicked(button) {
    // After a computed result, an operator continues the expression;
    // anything else (except "=" again) starts a fresh one.
    if (resultConfirmation) {
        if (isOperatorLike(button)) {
            resultConfirmation = false;
        } else if (button !== bEq) {
            resultConfirmation = false;
            resultCleaner();
        }
    }

    if (button === bEq) return handleEquals();
    if (button === c) return handleBackspace();
    if (button === aC) return resultCleaner();
    if (button === '.') return handleDecimalPoint();

    const lastChar = resultString.at(-1);

    // Sign toggle: "+"/"-" right after another "+"/"-" replaces it instead of stacking (e.g. "5+-" -> "5-").
    if ((button === '+' || button === '-') && (lastChar === '+' || lastChar === '-')) {
        resultString = resultString.slice(0, -1) + button;
        return renderAndPreview();
    }

    // Prevent stacking two operators in a row: replace the trailing one, collapsing a double if needed.
    if ((button === '*' || button === '/') && isOperatorLike(lastChar)) {
        resultString = resultString.slice(0, -1) + button;
        if (isOperatorLike(resultString.at(-2))) {
            resultString = resultString.slice(0, -2) + resultString.at(-1);
        }
        return renderAndPreview();
    }

    // Can't close a parenthesis right after an operator or an open parenthesis.
    if (button === ')' && (isOperatorLike(lastChar) || lastChar === '(')) {
        return;
    }

    // "(" right after a digit is only allowed to replace the initial placeholder "0"; otherwise it's blocked.
    if (button === '(' && isDigit(lastChar)) {
        if (resultString === '0') {
            resultString = '(';
            renderAndPreview();
        }
        return;
    }

    // Digits can't be typed directly after a closing parenthesis (an operator must come first).
    if (isDigit(button) && lastChar === ')') {
        return;
    }

    // Default: append the character, replacing the initial placeholder "0" if needed.
    if (resultString === '0') {
        resultString = '';
    }
    resultString += button;
    if (['/', '*', '.', ')'].includes(resultString)) {
        // Guards against the expression starting with a lone invalid character.
        resultString = '0';
    }
    renderAndPreview();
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

document.addEventListener('keydown', async (event) => {
    const isControlPressed = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (isControlPressed && key === 'c') {
        try {
            await navigator.clipboard.writeText(resultString);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    }
});

document.addEventListener('paste', (event) => {
    const pastedData = (event.clipboardData || window.clipboardData).getData('text');
    const sanitizedData = pastedData.replace(/[^0-9.+-/*]/g, '');
    if (sanitizedData) {
        sanitizedData.split('').forEach((char) => {
            showWhatAreClicked(char);
        });
    }
});

// History LOGIC

// In-memory only: cleared on refresh/close, never persisted (localStorage on purpose left out).
const historyContent = document.getElementById('historyContent');
let historyEntries = [];

function addToHistory(expression, result) {
    historyEntries.push({ expression, result });
    renderHistory();
}

function renderHistory() {
    historyContent.innerHTML = '';
    // Newest entry first.
    for (let i = historyEntries.length - 1; i >= 0; i--) {
        const entry = historyEntries[i];
        const item = document.createElement('div');
        item.className = 'historyItem';
        item.innerHTML =
            `<span class="historyExpression">${formatExpression(entry.expression)}</span>` +
            ` = <span class="historyResult">${formatExpression(entry.result)}</span>`;
        item.addEventListener('click', () => useHistoryEntry(i));
        historyContent.appendChild(item);
    }
}

function useHistoryEntry(index) {
    // Loads the entry back into the same state as right after pressing "=":
    // pressing an operator continues from this result, typing a digit starts fresh.
    const entry = historyEntries[index];
    if (!entry) return;
    resultString = resolvedExpression = entry.result;
    resultConfirmation = true;
    renderAndPreview();
}

function clearHistory() {
    historyEntries = [];
    renderHistory();
}