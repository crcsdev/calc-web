import { useState } from 'react';
import { currentNumber, isDigit, isOperatorLike, safeEval } from '../utils/calculatorEngine';

export function useCalculator(onResult: (expression: string, result: string) => void) {
  const [resultString, setResultString] = useState('0');
  const [spam, setSpam] = useState('');
  const [resultConfirmation, setResultConfirmation] = useState(false);
  const [resolvedExpression, setResolvedExpression] = useState('');
  const [lastOperatorAndOperand, setLastOperatorAndOperand] = useState('');

  const getLastOperatorAndOperand = (expression: string) => {
    const regex = /([\+\-\*\/])\s*(-?\d+(?:\.\d+)?)\s*$/;
    const match = expression.match(regex);
    if (match) setLastOperatorAndOperand(match[1] + match[2]);
  };

  const arithmeticOperations = (expression: string) => {
    try {
      const result = safeEval(expression);
      onResult(expression, result);
      setResultString(result);
      setResolvedExpression(result);
      setSpam('');
      setResultConfirmation(true);
    } catch { }
  };

  const updatePreview = (expression: string) => {
    try {
      setSpam(safeEval(expression));
    } catch {
      setSpam('');
    }
  };

  const handleEquals = () => {
    let expr = resultString;
    if (resultString === resolvedExpression) {
      expr = resultString + lastOperatorAndOperand;
    } else {
      getLastOperatorAndOperand(resultString);
    }
    arithmeticOperations(expr);
  };

  const resultCleaner = () => {
    setResultString('0');
    setSpam('');
  };

  const handleBackspace = () => {
    const next = resultString.slice(0, -1);
    if (next === '') {
      resultCleaner();
      return;
    }
    setResultString(next);
    updatePreview(next);
  };

  const handleDecimalPoint = () => {
    if (currentNumber(resultString).includes('.')) return;
    const lastChar = resultString.at(-1) ?? '';
    const needsLeadingZero = resultString === '0' || ['+', '-', '*', '/', '('].includes(lastChar);
    const next = resultString + (needsLeadingZero ? '0.' : '.');
    setResultString(next);
    updatePreview(next);
  };

  const showWhatAreClicked = (button: string) => {
    let str = resultString;

    if (resultConfirmation) {
      if (isOperatorLike(button)) {
        setResultConfirmation(false);
      } else if (button !== '=') {
        setResultConfirmation(false);
        resultCleaner();
        str = '0';
      }
    }

    if (button === '=') return handleEquals();
    if (button === 'C') return handleBackspace();
    if (button === 'AC') return resultCleaner();
    if (button === '.') return handleDecimalPoint();

    const lastChar = str.at(-1) ?? '';

    if ((button === '+' || button === '-') && (lastChar === '+' || lastChar === '-')) {
      str = str.slice(0, -1) + button;
      setResultString(str);
      updatePreview(str);
      return;
    }

    if ((button === '*' || button === '/') && isOperatorLike(lastChar)) {
      str = str.slice(0, -1) + button;
      if (isOperatorLike(str.at(-2) ?? '')) {
        str = str.slice(0, -2) + str.at(-1);
      }
      setResultString(str);
      updatePreview(str);
      return;
    }

    if (button === ')' && (isOperatorLike(lastChar) || lastChar === '(')) return;

    if (button === '(' && isDigit(lastChar)) {
      if (str === '0') {
        str = '(';
        setResultString(str);
        updatePreview(str);
      }
      return;
    }

    if (isDigit(button) && lastChar === ')') return;

    if (str === '0') str = '';
    str += button;
    if (['/', '*', '.', ')'].includes(str)) str = '0';

    setResultString(str);
    updatePreview(str);
  };

  const setResultFromHistory = (result: string) => {
    setResultString(result);
    setResolvedExpression(result);
    setResultConfirmation(true);
  };

  return {
    resultString,
    spam,
    resultConfirmation,
    resolvedExpression,
    lastOperatorAndOperand,
    showWhatAreClicked,
    handleBackspace,
    handleDecimalPoint,
    resultCleaner,
    setResultFromHistory,
  };
}