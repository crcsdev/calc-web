const expressionContainer = document.getElementById('expressionContainer');
const preResultContainer = document.getElementById('preResultContainer');
const pExpression = document.getElementById('Expression');
const pPreResult = document.getElementById('preResult');

export function displayScroller() {
    expressionContainer.scrollTop = expressionContainer.scrollHeight;
};

export function expressionTranslator(Expression) {
    return String(Expression).replaceAll("*", "×").replaceAll("/", "÷");
};

export function updateDisplay(Expression, preResult) {
    displayScroller();
    pExpression.textContent = expressionTranslator(Expression);
    pPreResult.textContent = preResult;
    console.log(Expression, preResult);
};

export function resetDisplay() {
    updateDisplay("0", "");
};
