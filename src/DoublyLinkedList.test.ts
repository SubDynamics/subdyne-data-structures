/* eslint-disable no-magic-numbers */

import { DoublyLinkedList, DoublyNode } from './DoublyLinkedList';
import { describe, expect, it } from '@jest/globals';

describe('DoublyLinked List', () => {
  it('creates a Doubly Linked List Node', () => {
    const testLinkedListNode = new DoublyNode(15);
    expect(testLinkedListNode.element).toBe(15);
    const testLinkedListNode2 = new DoublyNode('zebra');
    expect(testLinkedListNode2.element).toBe('zebra');
  });

  it('inserts elements at indexes to a Doubly Linked List', () => {
    const testList = new DoublyLinkedList();

    expect(testList.insertAt('dodecahedron', 0)).toBe(true);
    expect(testList.insertAt('antelope', 0)).toBe(true);
    testList.insertAt(23, 1);

    expect(testList.getElementAt(0)?.element).toBe('antelope');
    expect(testList.getElementAt(1)?.element).toBe(23);
    expect(testList.getElementAt(2)?.element).toBe('dodecahedron');
  });

  it('removes elements from a Doubly Linked List', () => {
    const testList = new DoublyLinkedList();

    testList.insertAt('antelope', 0);
    testList.insertAt(23, 1);
    testList.insertAt('dodecahedron', 2);

    expect(testList.removeAt(1)).toBe(23);
    expect(testList.removeAt(1)).toBe('dodecahedron');
    expect(testList.removeAt(0)).toBe('antelope');
  });
});
