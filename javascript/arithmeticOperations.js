const pResult = document.getElementById('pResult');
const divide  = document.getElementById('divide');
const pSpam   = document.getElementById('pSpam');
const mul     = document.getElementById('mul');
const bEq     = document.getElementById('bEq').textContent;
const aC      = document.getElementById('aC').textContent;
const c       = document.getElementById('c').textContent;

let resultConfirmation = false;

let resultString  = '0';
pResult.innerHTML = resultString;

document.querySelectorAll('.buttons').forEach((itm) => {
    itm.addEventListener('click', () => showWhatAreClicked(itm));
})

function showWhatAreClicked(button) {

    const isNumber = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(button.textContent);
    const isOperator = ['÷', '×', ',', '-', '+'].includes(button.textContent);

    if (resultConfirmation) {

        if (isOperator) {
            resultConfirmation = false;
        }

        if (!isOperator) {
            resultString       = '';
            resultConfirmation = false;
        }
        
    }

    if (button.textContent === bEq) {
        resultString = resultString.replaceAll('×', '*').replaceAll(',', '.').replaceAll('÷', '/');
        arithmeticOperations(resultString);
    }
    
    else if (button.textContent === c) {
        resultString = resultString.slice(0, -1);
        if (resultString === '') {
            resultString = '0';
        }
        pResult.innerHTML = resultString;
        resultForSpam(resultString);
    }
    
    else if (button.textContent === aC) {
        resultString = '0';
        pResult.innerHTML = resultString;
        resultForSpam(resultString);
    }

    else if ((button.textContent === '-'  ||
              button.textContent === '+') &&
             (resultString[resultString.length - 1] === '-' ||
              resultString[resultString.length - 1] === '+' )) {
        resultString = resultString.slice(0, -1);
        resultString = resultString + button.textContent;
        pResult.innerHTML = resultString;
        resultForSpam(resultString);
    }

    else if ((button.textContent === '÷'  ||
              button.textContent === '×'  ||
              button.textContent === ',') && 
             (resultString[resultString.length - 1] === '÷' ||
              resultString[resultString.length - 1] === '×' ||
              resultString[resultString.length - 1] === '-' ||
              resultString[resultString.length - 1] === '+' ||
              resultString[resultString.length - 1] === ',' )) {

        resultString = resultString.slice(0, -1);
        resultString = resultString + button.textContent;

        if ((button.textContent === '÷'  ||
             button.textContent === '×'  ||
             button.textContent === ',') && 
            (resultString[resultString.length - 2] === '÷' ||
             resultString[resultString.length - 2] === '×' ||
             resultString[resultString.length - 2] === '-' ||
             resultString[resultString.length - 2] === '+' ||
             resultString[resultString.length - 2] === ',' )) {

            resultString = resultString.slice(0, -1);

        }

        pResult.innerHTML = resultString;
        resultForSpam(resultString);

    }

    else if (button.textContent === ')' &&
             (resultString[resultString.length - 1] === '÷' ||
              resultString[resultString.length - 1] === '×' ||
              resultString[resultString.length - 1] === '-' ||
              resultString[resultString.length - 1] === '+' ||
              resultString[resultString.length - 1] === ',' ||
              resultString[resultString.length - 1] === '(' )) { return; }

    else if (button.textContent === '(' &&
            (resultString[resultString.length - 1] === '0' ||
             resultString[resultString.length - 1] === '1' ||
             resultString[resultString.length - 1] === '2' ||
             resultString[resultString.length - 1] === '3' ||
             resultString[resultString.length - 1] === '4' ||
             resultString[resultString.length - 1] === '5' ||
             resultString[resultString.length - 1] === '6' ||
             resultString[resultString.length - 1] === '7' ||
             resultString[resultString.length - 1] === '8' ||
             resultString[resultString.length - 1] === '9' )) { 
        
        if (resultString === '0') {
            resultString = '(';
            pResult.innerHTML = resultString;
            resultForSpam(resultString);
        }
        
        return;
    
    }

    else if (isNumber && resultString[resultString.length - 1] === ')') { return; }

    else {

        if (resultString === '0') {
            resultString = '';
        }

        resultString = resultString + button.textContent;


        if (resultString === '÷' ||
            resultString === '×' ||
            resultString === ',' ||
            resultString === ')') {
            resultString = '0';
        }

        pResult.innerHTML = resultString;
        resultForSpam(resultString);

    }
    
}

function arithmeticOperations(equation) {

    resultString       = Function(`"use strict"; return (${equation})`)();
    resultString       = resultString.toString();
    pSpam.innerHTML    = '';
    resultString       = resultString.replaceAll('.', ',');
    pResult.innerHTML  = resultString;
    resultConfirmation = true;

}

function resultForSpam(equation) {

    let spamString = '';

    spamString = equation.replaceAll('×', '*').replaceAll(',', '.').replaceAll('÷', '/');
    spamString = Function(`"use strict"; return (${spamString})`)();
    spamString = spamString.toString();

    if (spamString === '0') {
        spamString = '';
    }

    spamString      = spamString.replaceAll('.', ',');
    pSpam.innerHTML = spamString;

}