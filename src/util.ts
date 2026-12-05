export function defaultEquals<T>(a: T, b: T): boolean {
  return a === b;
}

export function double(amount: number): number {
  const DOUBLE_MULTIPLIER = 2;
  return amount * DOUBLE_MULTIPLIER;
}

export function half(amount: number): number {
  const HALF_DIVISOR = 2;
  return amount / HALF_DIVISOR;
}
