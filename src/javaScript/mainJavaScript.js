import * as Buttons from "./Buttons.js";

export const calculatorContainer = document.getElementById('calculatorContainer');
export const keyboardContainer   = document.getElementById('keyboardContainer');
export const floatingContainer   = document.getElementById('floatingContainer');
export const displayContainer    = document.getElementById('displayContainer');
export const htmlDocument        = document.documentElement;

Buttons.injectButtons();
