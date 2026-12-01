// 1. LEXER: Transforma texto em tokens
function tokenize(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const char = input[i];

    if (/\s/.test(char)) {
      i++; // Ignora espaços
    } else if (/[0-9.]/.test(char)) {
      let numStr = '';
      while (i < input.length && /[0-9.]/.test(input[i])) {
        numStr += input[i++];
      }
      tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
    } else if ('+-*/()'.includes(char)) {
      tokens.push({ type: char, value: char });
      i++;
    } else {
      throw new Error(`Caractere inválido: "${char}" na posição ${i}`);
    }
  }
  return tokens;
}

// 2. PARSER + AVALIADOR: Lê os tokens e resolve na hora
function evaluate(expression) {
  const tokens = tokenize(expression);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  // Nível 1: Soma e Subtração
  function parseExpression() {
    let left = parseTerm();

    while (peek() && (peek().type === '+' || peek().type === '-')) {
      const op = consume().type;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  // Nível 2: Multiplicação e Divisão
  function parseTerm() {
    let left = parseFactor();

    while (peek() && (peek().type === '*' || peek().type === '/')) {
      const op = consume().type;
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error("Divisão por zero");
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }

  // Nível 3: Números, Negativos (-x) e Parênteses
  function parseFactor() {
    const token = peek();
    if (!token) throw new Error("Expressão incompleta");

    // Suporte a número negativo (ex: -5 + 2)
    if (token.type === '-') {
      consume();
      return -parseFactor();
    }

    if (token.type === 'NUMBER') {
      consume();
      return token.value;
    }

    if (token.type === '(') {
      consume(); // consome '('
      const value = parseExpression();
      if (!peek() || peek().type !== ')') {
        throw new Error("Parêntese ')' esperado");
      }
      consume(); // consome ')'
      return value;
    }

    throw new Error(`Token inesperado: ${token.value}`);
  }

  const result = parseExpression();
  if (pos < tokens.length) {
    throw new Error(`Token extra não esperado: ${tokens[pos].value}`);
  }
  return result;
}

// Testando:
console.log(evaluate("10 + 2 * (5 - 3)")); // 14
console.log(evaluate("-5 + 3 * 2"));       // 1
