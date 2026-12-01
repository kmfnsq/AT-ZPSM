import { evaluate as evaluateMath } from 'mathjs';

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

export function evaluate(input: string): number {
  const expression = normalize(input);
  let result: unknown;

  try {
    result = evaluateMath(expression);
  } catch { // niedokończone działania
    throw new ExpressionError('Invalid expression'); 
  }

  if (typeof result !== 'number') { // dla przykładu; sqrt(-1)
    throw new ExpressionError('Invalid expression'); 
  }

  if (!Number.isFinite(result)) { // dzielenie przez 0
    throw new ExpressionError('Result is not a finite number'); 
  }

  return result;
}