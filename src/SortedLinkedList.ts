import LinkedList from './LinkedList';
import { Compare, defaultCompare, defaultEquals } from './util';

/**
 * Accepts mix types through insert() but cannot sort them
 * Needs a safeguard to reject inserting mismatched types
 * compareFn() doesn't accept mixed types but will silently fail
 */
export class SortedLinkedList<T> extends LinkedList<T> {
  private compareFn: <T>(a: T, b: T) => number;
  constructor(equalsFn = defaultEquals, compareFn = defaultCompare) {
    super(equalsFn);
    this.compareFn = compareFn;
  }

  private getIndexNextSortedElement(element: T): number {
    let current = this.head;
    let i = 0;

    // if size = 3, 2 is the last to go through,
    // then loop sets i = 3 for loop to terminate itself
    for (; i < this.size && current; i++) {
      const elementRelativeSize = this.compareFn(element, current.element);
      // iterates through list, items return BIGGER_THAN and IS_EQUAL until:
      if (elementRelativeSize === Compare.LESS_THAN) {
        return i;
      }
      current = current.next;
    }
    // element BIGGER_THAN everything in list
    // returns index after last item, which is equal value to this.size
    return i;
  }

  public insert(elementToAdd: T): boolean {
    if (this.isEmpty) {
      return super.insert(elementToAdd, 0);
    }
    const position = this.getIndexNextSortedElement(elementToAdd);
    return super.insert(elementToAdd, position);
  }

  // **** does this need to disable/override push() because it breaks sorting? ********
  // public push(elementToAdd: T): void {
  //   this.insert(elementToAdd);
  // }
}
