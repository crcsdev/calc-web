const pResult = document.getElementById('pResult');
const pSpam   = document.getElementById('pSpam');
const symbols = document.getElementById('symbols').textContent;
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

    const isOperator =['/', 'x', ',', '%', '-', '+'].includes(button.textContent);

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
        resultString = resultString.replaceAll('x', '*').replaceAll(',', '.');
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

    else if ((button.textContent === '/'  ||
              button.textContent === 'x'  ||
              button.textContent === ','  ||
              button.textContent === '%') && 
             (resultString[resultString.length - 1] === '/' ||
              resultString[resultString.length - 1] === 'x' ||
              resultString[resultString.length - 1] === '-' ||
              resultString[resultString.length - 1] === '+' ||
              resultString[resultString.length - 1] === ',' ||
              resultString[resultString.length - 1] === '%' )) {

        resultString = resultString.slice(0, -1);
        resultString = resultString + button.textContent;

        if ((button.textContent === '/'  ||
             button.textContent === 'x'  ||
             button.textContent === ','  ||
             button.textContent === '%') && 
            (resultString[resultString.length - 2] === '/' ||
             resultString[resultString.length - 2] === 'x' ||
             resultString[resultString.length - 2] === '-' ||
             resultString[resultString.length - 2] === '+' ||
             resultString[resultString.length - 2] === ',' ||
             resultString[resultString.length - 2] === '%' )) {

            resultString = resultString.slice(0, -1);

        }

        pResult.innerHTML = resultString;
        resultForSpam(resultString);

    }

    else if (button.textContent === 'Mn' ||
             button.textContent === 'Sym'  ) {
        return;
    }

    else {

        if (resultString === '0') {
            resultString = '';
        }

        resultString = resultString + button.textContent;


        if (resultString === '/' ||
            resultString === 'x' ||
            resultString === ',' ||
            resultString === '%') {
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

    spamString = equation.replaceAll('x', '*').replaceAll(',', '.');
    spamString = Function(`"use strict"; return (${spamString})`)();
    spamString = spamString.toString();

    if (spamString === '0') {
        spamString = '';
    }

    spamString      = spamString.replaceAll('.', ',');
    pSpam.innerHTML = spamString;

}