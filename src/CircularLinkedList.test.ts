/* eslint-disable no-magic-numbers */

import { CircularLinkedList } from './CircularLinkedList';
import { describe, expect, it } from '@jest/globals';

describe('Circular Linked List', () => {
  it('inserts element at expected position of Circular Linked List', () => {
    const testList = new CircularLinkedList();

    testList.push('antelope');
    testList.push(23);
    testList.push('dodecahedron');

    testList.insertAt('76', 1);

    expect(testList.getElementAt(0)?.element).toBe('antelope');
    expect(testList.getElementAt(1)?.element).toBe('76');
    expect(testList.getElementAt(2)?.element).toBe(23);
    expect(testList.getElementAt(3)?.element).toBe('dodecahedron');
  });

  it('removes elements from a Circular Linked List', () => {
    const testList = new CircularLinkedList();

    testList.insertAt('antelope', 0);
    testList.insertAt(23, 1);
    testList.insertAt('dodecahedron', 2);

    expect(testList.removeAt(1)).toBe(23);
    expect(testList.removeAt(1)).toBe('dodecahedron');
    expect(testList.removeAt(0)).toBe('antelope');
  });
});
