import AsyncStorage from '@react-native-async-storage/async-storage';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { CalculatorWidget } from './CalculatorWidget';
import {
  currentNumber,
  isDigit,
  isOperatorLike,
  safeEval,
} from '../utils/calculatorEngine';

const STORAGE_KEY = 'widgetResultString';
const CONFIRM_KEY = 'widgetResultConfirmation';
const RESOLVED_KEY = 'widgetResolvedExpression';
const LAST_OP_KEY = 'widgetLastOperatorAndOperand';
const HISTORY_KEY = 'historyEntries'; // shared with the main app's history

const getState = async () => {
  const resultString = (await AsyncStorage.getItem(STORAGE_KEY)) ?? '0';
  const resultConfirmation = (await AsyncStorage.getItem(CONFIRM_KEY)) === 'true';
  const resolvedExpression = (await AsyncStorage.getItem(RESOLVED_KEY)) ?? '';
  const lastOperatorAndOperand = (await AsyncStorage.getItem(LAST_OP_KEY)) ?? '';
  const bgColor = (await AsyncStorage.getItem('bgColor')) ?? '#FFFFFF';
  return { resultString, resultConfirmation, resolvedExpression, lastOperatorAndOperand, bgColor };
};

const saveState = async (state: {
  resultString: string;
  resultConfirmation: boolean;
  resolvedExpression: string;
  lastOperatorAndOperand: string;
}) => {
  await AsyncStorage.setItem(STORAGE_KEY, state.resultString);
  await AsyncStorage.setItem(CONFIRM_KEY, String(state.resultConfirmation));
  await AsyncStorage.setItem(RESOLVED_KEY, state.resolvedExpression);
  await AsyncStorage.setItem(LAST_OP_KEY, state.lastOperatorAndOperand);
};

const addToHistory = async (expression: string, result: string) => {
  const saved = await AsyncStorage.getItem(HISTORY_KEY);
  const entries = saved ? JSON.parse(saved) : [];
  entries.push({ expression, result });
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(entries));
};

const getLastOperatorAndOperand = (expression: string) => {
  const regex = /([\+\-\*\/])\s*(-?\d+(?:\.\d+)?)\s*$/;
  const match = expression.match(regex);
  return match ? match[1] + match[2] : '';
};

async function handleButtonPress(button: string) {
  let { resultString, resultConfirmation, resolvedExpression, lastOperatorAndOperand } = await getState();
  let str = resultString;

  if (resultConfirmation) {
    if (isOperatorLike(button)) {
      resultConfirmation = false;
    } else if (button !== '=') {
      resultConfirmation = false;
      str = '0';
    }
  }

  if (button === '=') {
    let expr = str;
    if (str === resolvedExpression) {
      expr = str + lastOperatorAndOperand;
    } else {
      lastOperatorAndOperand = getLastOperatorAndOperand(str);
    }
    try {
      const result = safeEval(expr);
      await addToHistory(expr, result);
      await saveState({ resultString: result, resultConfirmation: true, resolvedExpression: result, lastOperatorAndOperand });
    } catch { }
    return;
  }

  if (button === 'C') {
    const next = str.slice(0, -1);
    await saveState({
      resultString: next === '' ? '0' : next,
      resultConfirmation,
      resolvedExpression,
      lastOperatorAndOperand,
    });
    return;
  }

  if (button === 'AC') {
    await saveState({ resultString: '0', resultConfirmation: false, resolvedExpression: '', lastOperatorAndOperand: '' });
    return;
  }

  if (button === '.') {
    if (!currentNumber(str).includes('.')) {
      const lastChar = str.at(-1) ?? '';
      const needsLeadingZero = str === '0' || ['+', '-', '*', '/', '('].includes(lastChar);
      str += needsLeadingZero ? '0.' : '.';
    }
    await saveState({ resultString: str, resultConfirmation, resolvedExpression, lastOperatorAndOperand });
    return;
  }

  const lastChar = str.at(-1) ?? '';

  if ((button === '+' || button === '-') && (lastChar === '+' || lastChar === '-')) {
    str = str.slice(0, -1) + button;
    await saveState({ resultString: str, resultConfirmation, resolvedExpression, lastOperatorAndOperand });
    return;
  }

  if ((button === '*' || button === '/') && isOperatorLike(lastChar)) {
    str = str.slice(0, -1) + button;
    if (isOperatorLike(str.at(-2) ?? '')) {
      str = str.slice(0, -2) + str.at(-1);
    }
    await saveState({ resultString: str, resultConfirmation, resolvedExpression, lastOperatorAndOperand });
    return;
  }

  if (button === ')' && (isOperatorLike(lastChar) || lastChar === '(')) return;

  if (button === '(' && isDigit(lastChar)) {
    if (str === '0') {
      str = '(';
      await saveState({ resultString: str, resultConfirmation, resolvedExpression, lastOperatorAndOperand });
    }
    return;
  }

  if (isDigit(button) && lastChar === ')') return;

  if (str === '0') str = '';
  str += button;
  if (['/', '*', '.', ')'].includes(str)) str = '0';

  await saveState({ resultString: str, resultConfirmation, resolvedExpression, lastOperatorAndOperand });
}

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const widgetInfo = props.widgetInfo;

  if (props.widgetAction === 'WIDGET_CLICK' && props.clickAction === 'PRESS_BUTTON') {
    const button = (props.clickActionData as { button: string })?.button;
    if (button) await handleButtonPress(button);
  }

  const { resultString, bgColor } = await getState();
  const textColor = ['#000000', '#6667AB', '#BB2649'].includes(bgColor) ? '#FFFFFF' : '#000000';

  props.renderWidget(
    <CalculatorWidget resultString={resultString} bgColor={bgColor} textColor={textColor} />
  );
}