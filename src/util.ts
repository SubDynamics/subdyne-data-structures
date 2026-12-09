export function defaultEquals<T>(a: T, b: T): boolean {
  return a === b;
}

export function defaultCompare<T>(a: T, b: T): number {
  const Compare = {
    LESS_THAN: -1,
    BIGGER_THAN: 1
  };
  if (a === b) return 0;
  return a < b ? Compare.LESS_THAN : Compare.BIGGER_THAN;
}

export function double(amount: number): number {
  const DOUBLE_MULTIPLIER = 2;
  return amount * DOUBLE_MULTIPLIER;
}

export function half(amount: number): number {
  const HALF_DIVISOR = 2;
  return amount / HALF_DIVISOR;
}
