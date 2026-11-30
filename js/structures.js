
export class HashTable {
  constructor(capacity = 16) {
    this.capacity = capacity;
    this.buckets = Array.from({ length: capacity }, () => []);
    this.size = 0;
  }
  hash(key) {
    const text = String(key);
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    return hash % this.capacity;
  }
  set(key, value) {
    const bucket = this.buckets[this.hash(key)];
    const existing = bucket.find(entry => entry.key === String(key));
    if (existing) { existing.value = value; return; }
    bucket.push({ key: String(key), value }); this.size++;
    if (this.size / this.capacity > 0.75) this.resize();
  }
  get(key) {
    const entry = this.buckets[this.hash(key)].find(item => item.key === String(key));
    return entry ? entry.value : undefined;
  }
  has(key) { return this.buckets[this.hash(key)].some(item => item.key === String(key)); }
  delete(key) {
    const bucket = this.buckets[this.hash(key)];
    const index = bucket.findIndex(item => item.key === String(key));
    if (index < 0) return false;
    bucket.splice(index, 1); this.size--; return true;
  }
  values() { return this.buckets.flatMap(bucket => bucket.map(entry => entry.value)); }
  resize() {
    const oldEntries = this.buckets.flat();
    this.capacity *= 2; this.buckets = Array.from({ length: this.capacity }, () => []); this.size = 0;
    for (const entry of oldEntries) { this.buckets[this.hash(entry.key)].push(entry); this.size++; }
  }
}

export class DoublyLinkedList {
  constructor() { this.head = null; this.tail = null; this.size = 0; this.nodesById = new HashTable(); }
  append(value) {
    const node = { value, previous: this.tail, next: null };
    if (this.tail) this.tail.next = node; else this.head = node;
    this.tail = node; this.nodesById.set(String(value.id), node); this.size++; return node;
  }
  insertOrdered(value, compare) {
    if (!this.tail || compare(this.tail.value, value) <= 0) return this.append(value);
    let next = this.tail;
    while (next.previous && compare(next.previous.value, value) > 0) next = next.previous;
    const node = { value, previous: next.previous, next };
    if (node.previous) node.previous.next = node; else this.head = node;
    next.previous = node;
    this.nodesById.set(String(value.id), node); this.size++;
    return node;
  }
  removeById(id) {
    const node = this.nodesById.get(String(id)); if (!node) return false;
    if (node.previous) node.previous.next = node.next; else this.head = node.next;
    if (node.next) node.next.previous = node.previous; else this.tail = node.previous;
    this.nodesById.delete(String(id)); this.size--; return true;
  }
  toArray() { const result = []; let current = this.head; while (current) { result.push(current.value); current = current.next; } return result; }
  findById(id) { return this.nodesById.get(String(id))?.value; }
}

export class BinaryHeap {
  constructor(compare) { this.items = []; this.compare = compare; this.positions = new HashTable(); }
  size() { return this.items.length; }
  isEmpty() { return this.items.length === 0; }
  swap(a, b) {
    [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
    this.positions.set(String(this.items[a].id), { index: a }); this.positions.set(String(this.items[b].id), { index: b });
  }
  push(item) {
    const id = String(item.id); if (this.positions.has(id)) throw new Error(`Item ${id} já existe no heap.`);
    this.items.push(item); let index = this.items.length - 1; this.positions.set(id, { index }); this.bubbleUp(index);
  }
  peek() { return this.items[0]; }
  pop() {
    if (this.isEmpty()) return undefined;
    const root = this.items[0]; this.positions.delete(String(root.id));
    const last = this.items.pop();
    if (this.items.length) { this.items[0] = last; this.positions.set(String(last.id), { index: 0 }); this.bubbleDown(0); }
    return root;
  }
  remove(id) {
    const position = this.positions.get(String(id)); if (position === undefined) return undefined; const index = position.index;
    const removed = this.items[index]; this.positions.delete(String(id));
    const last = this.items.pop();
    if (index < this.items.length) { this.items[index] = last; this.positions.set(String(last.id), { index }); if (index > 0 && this.compare(this.items[index], this.items[Math.floor((index - 1) / 2)]) < 0) this.bubbleUp(index); else this.bubbleDown(index); }
    return removed;
  }
  update(id, changes) {
    const position = this.positions.get(String(id)); if (position === undefined) return false; const index = position.index;
    Object.assign(this.items[index], changes);
    if (index > 0 && this.compare(this.items[index], this.items[Math.floor((index - 1) / 2)]) < 0) this.bubbleUp(index); else this.bubbleDown(index);
    return true;
  }
  bubbleUp(start) { let i = start; while (i > 0) { const parent = Math.floor((i - 1) / 2); if (this.compare(this.items[i], this.items[parent]) >= 0) break; this.swap(i, parent); i = parent; } }
  bubbleDown(start) { let i = start; while (true) { const left = 2 * i + 1, right = left + 1; let smallest = i; if (left < this.items.length && this.compare(this.items[left], this.items[smallest]) < 0) smallest = left; if (right < this.items.length && this.compare(this.items[right], this.items[smallest]) < 0) smallest = right; if (smallest === i) break; this.swap(i, smallest); i = smallest; } }
  toArraySorted() {
    const copy = new BinaryHeap(this.compare);
    for (const item of this.items) copy.push(item);
    const sorted = [];
    while (!copy.isEmpty()) sorted.push(copy.pop());
    return sorted;
  }
}

export const comparePatients = (a, b) => a.risk - b.risk || a.arrivalTime - b.arrivalTime || a.id - b.id;
export const compareDoctors = (a, b) => a.completedCount - b.completedCount || a.lastAssignedAt - b.lastAssignedAt || a.id - b.id;
