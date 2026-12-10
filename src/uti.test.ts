/* eslint-disable no-magic-numbers */

import { describe, expect, it } from '@jest/globals';
import { Compare, defaultCompare } from './util';

describe('defaultComparison utility function', () => {
  it('compares numbers with numbers', () => {
    expect(defaultCompare(23, 46)).toBe(Compare.LESS_THAN);
    expect(defaultCompare(23, 22)).toBe(Compare.BIGGER_THAN);
    expect(defaultCompare(23, 23)).toBe(Compare.IS_EQUAL);
  });

  it('compares strings with strings', () => {
    expect(defaultCompare('monument', 'moribund')).toBe(Compare.LESS_THAN);
    expect(defaultCompare('monument', 'malfeasance')).toBe(Compare.BIGGER_THAN);
    expect(defaultCompare('monument', 'monument')).toBe(Compare.IS_EQUAL);
  });

  it('returns unreliable values when comparing different types', () => {
    // @ts-expect-error comparing a number with a string is not allowed
    expect(defaultCompare(23, 'antelope')).toBe(Compare.BIGGER_THAN);
    // @ts-expect-error comparing a number with a string is not allowed
    expect(defaultCompare('antelope', 23)).toBe(Compare.BIGGER_THAN);
  });
});
