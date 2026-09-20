import Decimal from 'decimal.js';

export const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
export const OPERATOR_LIKE = ['+', '-', '*', '/', '.'];

export const isDigit = (ch: string) => DIGITS.includes(ch);
export const isOperatorLike = (ch: string) => OPERATOR_LIKE.includes(ch);

export const currentNumber = (str: string) => {
  const match = str.match(/[^+\-*/()]+$/);
  return match ? match[0] : "";
};

export const formatExpression = (expression: string) =>
  expression
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-?\d+(?:\.\d*)?/g, match => {
      const isNegative = match.startsWith('-');
      const clean = isNegative ? match.slice(1) : match;
      const [intPart, decPart] = clean.split('.');
      const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const result = decPart !== undefined ? `${withThousands}.${decPart}` : withThousands;
      return isNegative ? `-${result}` : result;
    });

const evalWithDecimal = (expr: string): Decimal => {
  const tokens = expr.match(/(\d+\.?\d*)|[+\-*/()]/g) || [];
  const toRPN = (tokens: string[]) => {
    const output: string[] = [];
    const ops: string[] = [];
    const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };
    for (const t of tokens) {
      if (/\d/.test(t)) output.push(t);
      else if (t === '(') ops.push(t);
      else if (t === ')') {
        while (ops.length && ops[ops.length - 1] !== '(') output.push(ops.pop()!);
        ops.pop();
      } else {
        while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) output.push(ops.pop()!);
        ops.push(t);
      }
    }
    while (ops.length) output.push(ops.pop()!);
    return output;
  };
  const rpn = toRPN(tokens);
  const stack: Decimal[] = [];
  for (const t of rpn) {
    if (/\d/.test(t)) stack.push(new Decimal(t));
    else {
      const b = stack.pop()!, a = stack.pop()!;
      if (t === '+') stack.push(a.plus(b));
      if (t === '-') stack.push(a.minus(b));
      if (t === '*') stack.push(a.times(b));
      if (t === '/') stack.push(a.dividedBy(b));
    }
  }
  return stack[0];
};

export const safeEval = (expr: string) => evalWithDecimal(expr).toString();