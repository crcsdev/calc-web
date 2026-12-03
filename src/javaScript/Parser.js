export function formatExpression(Expression) {
  return Expression.replaceAll("÷", "/").replaceAll("×", "/");
};

export function tokenizeExpression(Expression) {
  const Tokens = [];
  let i = 0;

  while (i < Expression.length) {
    const Char = Expression[i];

    if (/\s/.test(Char)) {
      i++; // Testa e ignora os espaços (Não haverão, mas nunca é demais).
    } else if (/[\d.]/.test(Char)) {
      const initialNumber = i;
      while (i < Expression.length && /[\d.]/.test(Expression[i])) i++;
      const Text = Expression.slice(initialNumber, i);
    }
  }

  return Tokens;
};