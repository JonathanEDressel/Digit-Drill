/** Tolerance fraction for approximate square root answers. */
const SQRT_TOLERANCE = 0.01;

/**
 * Check whether a user-supplied answer string matches the expected answer.
 * Handles exact string match, numeric equality, and sqrt tolerance.
 */
export function validateAnswer(
  userAnswer: string,
  correctAnswer: string,
  operationType: string,
): boolean {
  const trimmed = userAnswer.trim();
  if (trimmed === '') return false;

  // Exact string match (handles fractions like "3/4")
  if (trimmed === correctAnswer.trim()) return true;

  const userNum = parseFloat(trimmed);
  const correctNum = parseFloat(correctAnswer);
  if (isNaN(userNum) || isNaN(correctNum)) return false;

  // Square root: accept answer within ±1% of correct value
  if (operationType === 'SQRT') {
    const diff = Math.abs(userNum - correctNum);
    return diff / Math.max(Math.abs(correctNum), 1) <= SQRT_TOLERANCE;
  }

  // General numeric equality (handles floating-point display differences)
  return Math.abs(userNum - correctNum) < 0.001;
}

/**
 * Check whether a fraction string (e.g. "2/4") is equivalent to another (e.g. "1/2").
 */
export function fractionEquals(a: string, b: string): boolean {
  const parseF = (s: string): [number, number] => {
    const parts = s.split('/');
    if (parts.length === 2) return [parseInt(parts[0], 10), parseInt(parts[1], 10)];
    return [parseInt(s, 10), 1];
  };
  const [an, ad] = parseF(a);
  const [bn, bd] = parseF(b);
  return an * bd === bn * ad;
}
