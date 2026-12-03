import LinkedList, { LinkedListNode } from './LinkedList';
import { defaultEquals } from './util';

export class DoublyNode<T> extends LinkedListNode<T> {
  public prev?: DoublyNode<T>;
  constructor(element: T, next?: DoublyNode<T>, prev?: DoublyNode<T>) {
    super(element, next);
    this.prev = prev;
  }
}

export class DoublyLinkedList<T> extends LinkedList<T> {
  protected head: DoublyNode<T> | undefined;
  private tail: DoublyNode<T> | undefined;
  constructor(equalsFn = defaultEquals) {
    super(equalsFn);
    this.head = undefined;
  }

  public insertAt(elementToAdd: T, insertionIndex: number): boolean {
    if (insertionIndex >= 0 && insertionIndex < this.count) {
      const newNode = new DoublyNode(elementToAdd);
      let current = this.head;
      if (insertionIndex === 0) {
        // if list is empty, newNode is head and tail.
        if (this.head === undefined) {
          this.head = newNode;
          this.tail = newNode;
        } else {
          // if previous head exists, reassign head and assign prev property of
          // node moving to index 1.
          newNode.next = this.head;
          if (current) current.prev = newNode;
          this.head = newNode;
        }
      } else if (insertionIndex === this.count) {
        current = this.tail;
        if (current) current.next = newNode;
        newNode.prev = current;
        this.tail = newNode;
      } else {
        const previous = this.getElementAt(insertionIndex - 1);
        current = previous?.next;
        newNode.next = current;
        if (previous) previous.next = newNode;
        if (current) current.prev = newNode;
        newNode.prev = previous;
      }
      this.count++;
      return true;
    }
    return false;
  }
}
