/* eslint-disable no-magic-numbers */

import { DoublyLinkedList, DoublyNode } from './DoublyLinkedList';
import { describe, expect, it } from '@jest/globals';

describe('DoublyLinked List', () => {
  it('creates a Linked List Node', () => {
    const testLinkedListNode = new DoublyNode(15);
    expect(testLinkedListNode.element).toBe(15);
    const testLinkedListNode2 = new DoublyNode('zebra');
    expect(testLinkedListNode2.element).toBe('zebra');
  });

  it('pushes elements to a Linked List', () => {
    const testList = new DoublyLinkedList();

    testList.push('antelope');
    testList.push(23);
    testList.push('dodecahedron');

    expect(testList.getElementAt(0)?.element).toBe('antelope');
    expect(testList.getElementAt(1)?.element).toBe(23);
    expect(testList.getElementAt(2)?.element).toBe('dodecahedron');
  });
});
