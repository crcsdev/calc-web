let Expression = "0";
let preResult = "";

function resetDisplay() {
    Expression = "0";
    preResult = "";
};

function updateDisplay() {
    expressionContainer.innerHTML = Expression;
    preResultContainer.innerHTML = preResult;
};
