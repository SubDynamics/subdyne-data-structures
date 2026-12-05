import LinkedList, { LinkedListNode } from './LinkedList';
import { defaultEquals } from './util';

export class DoublyNode<T> extends LinkedListNode<T> {
  declare next?: DoublyNode<T>;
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

  // public override getElementAt(index: number): DoublyNode<T> | undefined {
  //   return super.getElementAt(index) as DoublyNode<T> | undefined;
  // }

  /**
   * NEED TO OVERRIDE PUSH TO MAKE DOUBLYNODES. Pass as function arg?
   */

  public insertAt(elementToAdd: T, insertionIndex: number): boolean {
    if (insertionIndex >= 0 && insertionIndex <= this.count) {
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
        // last in the list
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

  /**
   * Improvements to insert & remove:
   *  - Add to end of list if count is out of range
   *  - iterate from end if position > count/2  
   * */

  public removeAt(indexToRemove: number): T | undefined {
    if (indexToRemove >= 0 && indexToRemove < this.count) {
      let current = this.head;
      if (indexToRemove === 0) {
        this.head = current?.next;
        // if there is only one item, then we update tail as well NEW
        if (this.count === 1) {
          this.tail = undefined;
        } else {
          if (this.head) this.head.prev = undefined;
        }
      } else if (indexToRemove === this.count - 1) {
        // last item NEW
        current = this.tail;
        this.tail = current?.prev;
        if (this.tail) this.tail.next = undefined;
      } else {
        current = this.getElementAt(indexToRemove);
        const previous = current?.prev;
        // link previous with current's next; skip it to remove
        if (previous) previous.next = current?.next;
        if (current && current.next) current.next.prev = previous;
      }
      this.count--;
      return current?.element;
    }
    return undefined;
  }
}
