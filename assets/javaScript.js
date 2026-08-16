// SERVICE WORKER

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
        .then((registration) => {
            console.log('Service Worker registrado:', registration);
        })
        .catch((error) => {
            console.error('Erro no registro do Service Worker:', error);
        });
    navigator.serviceWorker.ready.then((registration) => {
        if (!registration.active) return;
        const channel = new MessageChannel();
        channel.port1.onmessage = (event) => {
            const version = event.data.version;
            const element = document.getElementById('versionDisplay');
            if (element) {
                element.innerText = version;
            }
        };
        registration.active.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
    });
}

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
const aboutUs = document.getElementById('aboutUs');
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
    } else if (popupId === 'aboutUs') {
        aboutUs.style.display = 'block';
        menuButton.style.transform = 'rotate(90deg)';
    }
}

function closePopup() {
    const isOpen = mainMenu.style.display === 'block' ||
        colorCards.style.display === 'block' ||
        mathExplanations.style.display === 'block' ||
        aboutUs.style.display === 'block';
    if (isOpen) {
        mathExplanations.style.display = 'none';
        colorCards.style.display = 'none';
        mainMenu.style.display = 'none';
        aboutUs.style.display = 'none';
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