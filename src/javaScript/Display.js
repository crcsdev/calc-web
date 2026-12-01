const expressionContainer = document.getElementById('expressionContainer');
const preResultContainer = document.getElementById('preResultContainer');

export function updateDisplay(Expression, preResult) {
    expressionContainer.innerHTML = Expression;
    preResultContainer.innerHTML = preResult;
    console.log(Expression, preResult);
};

export function resetDisplay() {
    updateDisplay("0", "");
};
