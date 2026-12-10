/* eslint-disable no-magic-numbers */

import { describe, expect, it } from '@jest/globals';
import { SortedLinkedList } from './SortedLinkedList';

describe('Sorted Linked List', () => {
  it('inserts string elements and keeps list sorted', () => {
    const testList = new SortedLinkedList();

    testList.insert('antelope');
    testList.insert('xylophone');
    testList.insert('dodecahedron');

    testList.insert('morlock');

    expect(testList.getElementAt(0)?.element).toBe('antelope');
    expect(testList.getElementAt(1)?.element).toBe('dodecahedron');
    expect(testList.getElementAt(2)?.element).toBe('morlock');
    expect(testList.getElementAt(3)?.element).toBe('xylophone');
  });

  // it('enforces single element type (string/number) for sorting', () => {
  //   const testList = new SortedLinkedList();

  //   testList.insert(76);
  //   testList.insert('xylophone');
  //   testList.insert(23);
  //   testList.insert('antelope');

  // });
});
