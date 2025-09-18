import { Injectable } from '@angular/core';
import { Dish } from './restaurant';

export interface CartItem extends Dish { qty: number; }

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'cartItems';
  private _items: CartItem[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this._items));
  }

  private loadFromStorage() {
    const data = localStorage.getItem(this.storageKey);
    if (data) this._items = JSON.parse(data);
  }

  items() { return this._items; }

  addById(id: number) {
    const found = this._items.find(i => i.id === id);
    if (found) {
      found.qty++;
      this.save();
    }
  }
  add(dish: Dish) {
    const found = this._items.find(i => i.id === dish.id);
    if (found) found.qty++;
    else this._items.push({ ...dish, qty: 1 });
    this.save();
  }

  remove(id: number) {
    this._items = this._items.filter(i => i.id !== id);
    this.save();
  }

  decrement(id: number) {
    const found = this._items.find(i => i.id === id);
    if (!found) return;
    found.qty--;
    if (found.qty <= 0) this.remove(id);
    else this.save();
  }

  clear() {
    this._items = [];
    this.save();
  }

  totalCount() { return this._items.reduce((s, i) => s + i.qty, 0); }
  totalAmount() { return this._items.reduce((s, i) => s + i.qty * i.price, 0); }
}
