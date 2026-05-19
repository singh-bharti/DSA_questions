class Deque {
  constructor() {
    this.item = {}; //stores element
    this.front = 0; //tracks the front index
    this.rear = 0; //tracks the rear index
  }

  //Add element at rear
  addRear(element) {
    this.item[this.rear] = element;
    this.rear++;
  }

  //Add element at front
  addFront(element) {
    if (this.isEmpty()) {
      //If empty, just add to rear
      this.addRear(element);
    } else if (this.front > 0) {
      //There is a space at left side
      this.front--;
      this.item[this.front] = element;
    } else {
      //no space left, shift everything to the right
      for (let i = this.rear; i > this.front; i--) {
        this.item[i] = this.item[i - 1];
      }
      this.rear++;
      this.item[this.front] = element;
    }
  }

  removeFront() {
    if (this.isEmpty()) return undefined;
    const element = this.item[this.front];
    delete this.item[this.front];
    this.front++;
    return element;
  }

  removeRear() {
    if (this.isEmpty()) return undefined;
    this.rear--;
    const element = this.item[this.rear];
    delete this.item[this.rear];
    return element;
  }

  peakFront() {
    if (this.isEmpty()) return undefined;
    return this.item[this.front];
  }

  peakRear() {
    if (this.isEmpty()) return undefined;
    return this.item[this.rear - 1];
  }

  isEmpty() {
    return this.size() === 0;
  }

  size() {
    return this.rear - this.front;
  }

  clear() {
    this.item = {};
    this.front = 0;
    this.rear = 0;
  }

  //Print dequeue
  toString() {
    if (this.isEmpty()) return '';
    let result = [];
    for (let i = this.front; i < this.rear; i++) {
      result.push(this.item[i]);
    }
    return result.join(',');
  }
}

const deque = new Deque();

deque.addRear(10);
deque.addRear(20);
deque.addFront(5);
deque.addFront(2);

console.log(deque.toString()); // 2, 5, 10, 20

console.log(deque.removeFront()); // 2
console.log(deque.removeRear()); // 20
console.log(deque.peekFront()); // 5
console.log(deque.peekRear()); // 10
console.log(deque.size()); // 2
console.log(deque.isEmpty()); // false

deque.clear();
console.log(deque.isEmpty()); // true

//Time complexity = O(1) -> items are Object, O(n)-> items in array
//Space compexity = O(n)
