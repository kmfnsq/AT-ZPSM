import { isOperatorNode, type MathNode, parse } from 'mathjs';

export class ExpressionError extends Error {}

function normalize(input: string): string {
  return input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-') // U+2212 (keyboard) -> U+002D (code)
    .replace(/,/g, '.')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi');
}

function dividesByZero(tree: MathNode): boolean {
  return tree.filter(
    (node) => isOperatorNode(node) && node.fn === 'divide' && node.args[1].compile().evaluate() === 0,
  ).length > 0;
}

export function evaluate(input: string): number {
  if (input.trim() === '') {
    throw new ExpressionError('Empty expression');
  }

  const expression = normalize(input);
  let tree: MathNode;
  let result: unknown;

  try {
    tree = parse(expression);
    result = tree.compile().evaluate();
  } catch { // niedokończone działanie
    throw new ExpressionError('Invalid expression');
  }

  if (dividesByZero(tree)) {
    throw new ExpressionError('Division by zero');
  }

  if (typeof result !== 'number' || Number.isNaN(result)) { // dla przykładu; sqrt(-1)
    throw new ExpressionError('Result is not a real number');
  }

  if (!Number.isFinite(result)) { // 10^1000, etc...
    throw new ExpressionError('Result is not a finite number'); 
  }

  return result;
}