import LinkedList, { LinkedListNode } from './LinkedList';
import { defaultEquals } from './util';

export class CircularLinkedList<T> extends LinkedList<T> {
  constructor(equalsFn = defaultEquals) {
    super(equalsFn);
  }

  public insert(elementToAdd: T, elementIndex: number): boolean {
    if (elementIndex >= 0 && elementIndex <= this.count) {
      const node = new LinkedListNode(elementToAdd);
      let current = this.head;
      if (elementIndex === 0) {
        if (this.head === undefined) {
          this.head = node;
          node.next = this.head;
        } else {
          node.next = current;
          current = this.getElementAt(this.size);
          // repeated, can optimize
          this.head = node;
          if (current) current.next = this.head;
        }
      } else {
        const previous = this.getElementAt(elementIndex - 1);
        node.next = previous?.next;
        if (previous) previous.next = node;
      }
      this.count++;
      return true;
    }
    return false;
  }

  public removeAt(indexToRemove: number): T | undefined {
    if (indexToRemove >= 0 && indexToRemove < this.count) {
      let current = this.head;
      if (indexToRemove === 0) {
        if (this.size === 1) {
          this.head = undefined;
        } else {
          const removed = this.head;
          // gets last element to link back to first
          current = this.getElementAt(this.size);
          this.head = this.head?.next;
          if (current) current.next = this.head;
          current = removed;
        }
      } else {
        // no need to update last element for circular list
        const previous = this.getElementAt(indexToRemove - 1);
        current = previous?.next;
        if (previous) previous.next = current?.next;
      }
      this.count--;
      return current?.element;
    }
    return undefined;
  }
}
