import LinkedList from './LinkedList';
import { defaultEquals } from './util';

export class CircularLinkedList<T> extends LinkedList<T> {
  constructor(equalsFn = defaultEquals) {
    super(equalsFn);
  }
}
