// SERVICE WORKER

async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    try {
        const registration = await navigator.serviceWorker.register('serviceWorker.js');
        console.log('Service Worker registered:', registration);
    } catch (error) {
        console.error('Service Worker registration failed:', error);
        return;
    }

    const readyRegistration = await navigator.serviceWorker.ready;
    if (!readyRegistration.active) return;

    // Ask the active service worker for its cache version and show it on screen, if present.
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => {
        const version = event.data.version;
        const element = document.getElementById('versionDisplay');
        if (element) element.innerText = version;
    };
    readyRegistration.active.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
}

registerServiceWorker();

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

// POPUPS

const popups = {
    mainMenu: document.getElementById('mainMenu'),
    colorCards: document.getElementById('colorCards'),
    mathExplanations: document.getElementById('mathExplanations'),
    aboutUs: document.getElementById('aboutUs'),
};
const menuButton = document.getElementById('menuButton');

function openPopup(popupId, event) {
    event.stopPropagation();
    const popup = popups[popupId];
    if (!popup) return;

    if (popupId === 'mainMenu' && popup.style.display === 'block') {
        closePopup();
        return;
    }
    popup.style.display = 'block';
    menuButton.style.transform = 'rotate(90deg)';
}

function closePopup() {
    const isOpen = Object.values(popups).some((popup) => popup.style.display === 'block');
    if (!isOpen) return;
    Object.values(popups).forEach((popup) => { popup.style.display = 'none'; });
    menuButton.style.transform = '';
}

document.addEventListener('click', (event) => {
    const clickedInsideAnyPopup = Object.values(popups).some((popup) => popup.contains(event.target));
    if (!clickedInsideAnyPopup) {
        closePopup();
    }
})

// TRANSLATIONS

const translations = {
    en: {
        meta_title: "CALC | Minimalist Calculator",
        meta_description: "CALC is a free calculator. Simple, fast and easy to use.",
        brand_name: "CALC",
        menu_math_basics: "Math Basics",
        menu_colors: "Colors",
        menu_about: "About Us",
        menu_privacy: "Privacy Policy",
        menu_terms: "Terms of Use",
        math_header: "Math Basics",
        math_intro_title: "What's is Mathematics?",
        math_intro_quote:
            '"Mathematics is the abstract study of quantity, structure, space, and change. ' +
            'It acts as a universal language and tool, using logical reasoning, patterns, ' +
            'and symbols to model and solve problems in science, technology, and everyday life." ' +
            '(<a href="https://maa.org/math-values/what-is-mathematics/">MAA</a>)',
        math_pillars_title: "The Four Pillars of Mathematics",
        math_pillars_intro: "Mathematics is broadly divided into several core branches:",
        math_pillar_arithmetic_name: "Arithmetic & Number Theory:",
        math_pillar_arithmetic_desc:
            "The foundational study of numbers (like addition and multiplication) and their properties.",
        math_pillar_algebra_name: "Algebra:",
        math_pillar_algebra_desc:
            "The study of structure and variables, allowing us to generalize relationships and solve unknown quantities through equations.",
        math_pillar_geometry_name: "Geometry & Topology:",
        math_pillar_geometry_desc:
            "The study of space, shapes, sizes, and relative positions of objects.",
        math_pillar_calculus_name: "Calculus & Analysis:",
        math_pillar_calculus_desc:
            "The study of change and motion, encompassing rates, limits, and how things accumulate over time.",
        math_arithmetic_title: "Arithmetic",
        math_arithmetic_intro:
            "Arithmetic is the oldest and most fundamental branch of mathematics, focusing on the study of numbers and the basic operations performed with them. It serves as the foundation for almost all other areas of math and is used daily around the world.",
        math_ops_intro: "Arithmetic is structured around four primary operations:",
        math_op_add_name: "Addition (+):",
        math_op_add_desc: "Combines quantities to find a total.",
        math_op_sub_name: "Subtraction (\u2212):",
        math_op_sub_desc: "Finds the difference between quantities or removes a part from a whole.",
        math_op_mul_name: "Multiplication (\u00D7):",
        math_op_mul_desc: "Functions as repeated addition of the same number a specific number of times.",
        math_op_div_name: "Division (\u00F7):",
        math_op_div_desc:
            "Splits a quantity into equal parts or finds how many times one number fits into another.",
        math_numbers_intro: "To perform these operations, arithmetic utilizes different categories of numbers:",
        math_num_natural_name: "Natural Numbers:",
        math_num_natural_desc: "Whole, positive counting numbers (0, 1, 2, 3...).",
        math_num_integer_name: "Integers:",
        math_num_integer_desc: "Include natural numbers, their negative opposites, and zero (..., -2, -1, 0, 1, 2...).",
        math_num_rational_name: "Rational Numbers:",
        math_num_rational_desc: "Fractions and decimals that represent parts of a whole (such as 1/2 or 0.5).",
        colors_header: "Colors",
        color_white: "White",
        color_black: "Black",
        color_blue: "Blue",
        color_green: "Green",
        color_pink: "Pink",
        color_purple: "Purple",
        color_yellow: "Yellow",
        color_red: "Red",
        aria_all_clear: "Clear all",
        aria_clear: "Clear",
        aria_menu: "Open menu",
        aria_lang_toggle: "Switch language",
        about_title: "What's CALC?",
        about_desc: "CALC is a simple and free calculator developed to learn programming.",
        about_dev_title: "Who is the Developer?",
        about_dev_desc: 'CALC is developed by Caio Ronald Carlos da Silva. Check out his profile on <a href="https://github.com/caioronaldsilva" target="_blank">GitHub</a>.',
        about_version: 'Version'
    },

    "pt-BR": {
        meta_title: "CALC | Calculadora Minimalista",
        meta_description: "CALC é uma calculadora gratuita. Simples, rápida e fácil de usar.",
        brand_name: "CALC",
        menu_math_basics: "Matemática Básica",
        menu_colors: "Cores",
        menu_about: "Sobre Nós",
        menu_privacy: "Política de Privacidade",
        menu_terms: "Termos de Uso",
        math_header: "Matemática Básica",
        math_intro_title: "O que é Matemática?",
        math_intro_quote:
            '"A matemática é o estudo abstrato da quantidade, estrutura, espaço e mudança. ' +
            'Ela funciona como uma linguagem e ferramenta universal, usando raciocínio lógico, ' +
            'padrões e símbolos para modelar e resolver problemas na ciência, tecnologia e no dia a dia." ' +
            '(<a href="https://maa.org/math-values/what-is-mathematics/">MAA</a>)',
        math_pillars_title: "Os Quatro Pilares da Matemática",
        math_pillars_intro: "A matemática é amplamente dividida em vários ramos centrais:",
        math_pillar_arithmetic_name: "Aritmética e Teoria dos Números:",
        math_pillar_arithmetic_desc:
            "O estudo fundamental dos números (como adição e multiplicação) e suas propriedades.",
        math_pillar_algebra_name: "Álgebra:",
        math_pillar_algebra_desc:
            "O estudo da estrutura e das variáveis, que nos permite generalizar relações e resolver quantidades desconhecidas por meio de equações.",
        math_pillar_geometry_name: "Geometria e Topologia:",
        math_pillar_geometry_desc:
            "O estudo do espaço, das formas, dos tamanhos e das posições relativas dos objetos.",
        math_pillar_calculus_name: "Cálculo e Análise:",
        math_pillar_calculus_desc:
            "O estudo da mudança e do movimento, abrangendo taxas, limites e como as coisas se acumulam ao longo do tempo.",
        math_arithmetic_title: "Aritmética",
        math_arithmetic_intro:
            "A aritmética é o ramo mais antigo e fundamental da matemática, focado no estudo dos números e das operações básicas realizadas com eles. Ela serve como base para quase todas as outras áreas da matemática e é usada diariamente em todo o mundo.",
        math_ops_intro: "A aritmética é estruturada em torno de quatro operações principais:",
        math_op_add_name: "Adição (+):",
        math_op_add_desc: "Combina quantidades para encontrar um total.",
        math_op_sub_name: "Subtração (\u2212):",
        math_op_sub_desc: "Encontra a diferença entre quantidades ou remove uma parte de um todo.",
        math_op_mul_name: "Multiplicação (\u00D7):",
        math_op_mul_desc: "Funciona como a soma repetida do mesmo número um número específico de vezes.",
        math_op_div_name: "Divisão (\u00F7):",
        math_op_div_desc:
            "Divide uma quantidade em partes iguais ou encontra quantas vezes um número cabe em outro.",
        math_numbers_intro: "Para realizar essas operações, a aritmética utiliza diferentes categorias de números:",
        math_num_natural_name: "Números Naturais:",
        math_num_natural_desc: "Números inteiros positivos usados para contar (0, 1, 2, 3...).",
        math_num_integer_name: "Números Inteiros:",
        math_num_integer_desc: "Incluem os números naturais, seus opostos negativos e o zero (..., -2, -1, 0, 1, 2...).",
        math_num_rational_name: "Números Racionais:",
        math_num_rational_desc: "Frações e decimais que representam partes de um todo (como 1/2 ou 0,5).",
        colors_header: "Cores",
        color_white: "Branco",
        color_black: "Preto",
        color_blue: "Azul",
        color_green: "Verde",
        color_pink: "Rosa",
        color_purple: "Roxo",
        color_yellow: "Amarelo",
        color_red: "Vermelho",
        aria_all_clear: "Limpar tudo",
        aria_clear: "Limpar",
        aria_menu: "Abrir menu",
        aria_lang_toggle: "Trocar idioma",
        about_title: "O que é o CALC?",
        about_desc: "CALC é uma calculadora simples e gratuita, desenvolvida para aprender programação.",
        about_dev_title: "Quem é o Desenvolvedor?",
        about_dev_desc: 'O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no <a href="https://github.com/caioronaldsilva" target="_blank">GitHub</a>.',
        about_version: 'Versão:'
    },
};