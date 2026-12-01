import * as Buttons from "./Buttons.js";
import * as Popups from "./Popups.js";

const displayContainer = document.getElementById('displayContainer');
const expressionContainer = document.getElementById('expressionContainer');
const calculatorContainer = document.getElementById('calculatorContainer');
const preResultContainer = document.getElementById('preResultContainer');

Buttons.injectButtons();
Display.updateDisplay();
