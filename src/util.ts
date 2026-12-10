export function defaultEquals<T>(a: T, b: T): boolean {
  return a === b;
}

// I'd like this better as an enum
export const Compare = {
  LESS_THAN: -1,
  IS_EQUAL: 0,
  BIGGER_THAN: 1
};

/**
 * Prevents explicit comparison of different types (e.g. string/number) via Typescript linter
 * but will silently coerce values at runtime, which can produce unreliable results.
 * SortedLinkedList does this when it inserts multiple values in the same list.
 * @param a first value to compare
 * @param b second value to compare
 * @returns number assigned in [Compare] object, if param [a] is less than, equal to, or greater than [b]
 */
export function defaultCompare<T>(a: T, b: T): number {
  if (a === b) return Compare.IS_EQUAL;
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
