import LinkedList from "./linkedList.js";

export default class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.bucket = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    let hashCode = this.hash(key);
    if (hashCode < 0 || hashCode >= this.bucket.length) {
      throw new Error("Trying to access index out of bounds");
    }

    if (this.bucket[hashCode] === undefined) {
      const head = new LinkedList();
      head.append([key, value]);
      this.bucket[hashCode] = head;
    } else if (this.bucket[hashCode].contains(key)) {
      this.bucket[hashCode].head.value[1] = value;
    } else {
      this.bucket[hashCode].append([key, value]);
    }

    if (this.length() > Math.ceil(this.capacity * this.loadFactor)) {
      this.resize();
    }
  }

  get(key) {
    for (let i = 0; i < this.capacity; i++) {
      if (this.bucket[i] && this.bucket[i].contains(key)) {
        return this.bucket[i].at(this.bucket[i].find(key)).value[1];
      }
    }
    return null;
  }

  has(key) {
    const contain = this.get(key);
    if (contain === null) {
      return false;
    } else {
      return true;
    }
  }

  remove(key) {
    if (!this.has(key)) {
      return false;
    }

    for (let i = 0; i < this.capacity; i++) {
      if (this.bucket[i] && this.bucket[i].contains(key)) {
        const index = this.bucket[i].find(key);
        this.bucket[i].removeAt(index);
      }
    }
    return true;
  }

  length() {
    let res = 0;
    for (let i = 0; i < this.capacity; i++) {
      if (this.bucket[i]) {
        res += this.bucket[i].size();
      }
    }
    return res;
  }

  clear() {
    for (let i = 0; i < this.capacity; i++) {
      if (this.bucket[i]) {
        this.bucket[i].head = null;
      }
    }
  }

  keys() {
    let res = "";
    for (let i = 0; i < this.capacity - 1; i++) {
      if (this.bucket[i]) {
        const string = this.bucket[i].toStringKey();
        res = res.concat(string + ", ");
      }
    }

    const string = this.bucket[this.capacity - 1].toStringKey();
    res = res.concat(string);
    return res;
  }

  values() {
    let res = "";
    for (let i = 0; i < this.capacity - 1; i++) {
      if (this.bucket[i]) {
        const string = this.bucket[i].toStringValue();
        res = res.concat(string + ", ");
      }
    }

    const string = this.bucket[this.capacity - 1].toStringValue();
    res = res.concat(string);
    return res;
  }

  entries() {
    let res = new Array();

    for (let i = 0; i < this.capacity - 1; i++) {
      if (this.bucket[i]) {
        let tmp = this.bucket[i].head;
        while (tmp !== null) {
          res.push(tmp.value);
          tmp = tmp.nextNode;
        }
      }
    }
    return res;
  }

  resize() {
    this.capacity *= 2;
    const oldBucket = this.bucket;
    this.bucket = new Array(this.capacity);

    for (const head of oldBucket) {
      if (head !== undefined) {
        let current = head.head;
        while (current !== null) {
          const [key, value] = current.value;
          this.set(key, value);
          current = current.nextNode;
        }
      }
    }
  }
}
