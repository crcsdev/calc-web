function getPreferredLanguage() {
    const saved = localStorage.getItem('lang');
    if (saved && translations[saved]) return saved;
    const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return browserLang.startsWith('pt') ? 'pt-BR' : 'en';
}

function applyTranslations(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
        const [attr, key] = el.getAttribute('data-i18n-attr').split(':');
        if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
    const langButton = document.getElementById('langToggle');
    if (langButton) langButton.innerHTML = lang === 'pt-BR' ? '<h3>Inglês</h3>' : '<h3>Portuguese</h3>';
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    localStorage.setItem('lang', lang);
    applyTranslations(lang);
}

function toggleLanguage() {
    const current = localStorage.getItem('lang') || getPreferredLanguage();
    setLanguage(current === 'pt-BR' ? 'en' : 'pt-BR');
}

window.addEventListener('DOMContentLoaded', () => {
    applyTranslations(getPreferredLanguage());
});

const translations = {
    en: {
        meta_title: "CALC | Minimalist Calculator",
        meta_description: "CALC is a free calculator. Simple, fast and easy to use.",
        brand_name: "CALC",
        history: "History",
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
        aria_history: "Open history",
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
        history: "Histórico",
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
        aria_history: "Abrir histórico", // Fixed key name from aria_menu to aria_history
        aria_lang_toggle: "Trocar idioma",
        about_title: "O que é o CALC?",
        about_desc: "CALC é uma calculadora simples e gratuita, desenvolvida para aprender programação.",
        about_dev_title: "Quem é o Desenvolvedor?",
        about_dev_desc: 'O CALC é desenvolvido por Caio Ronald Carlos da Silva. Confira o perfil dele no <a href="https://github.com/caioronaldsilva" target="_blank">GitHub</a>.',
        about_version: 'Versão:'
    },
};