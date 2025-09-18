
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2>Your Cart</h2>
    <div *ngIf="items().length === 0">Empty cart</div>
    <div *ngFor="let item of items()" style="display:flex;justify-content:space-between;border:1px solid #ccc;padding:8px;margin:4px">
      <div>
        {{ item.name }} - ₹{{ item.price }} × {{ item.qty }}
      </div>
      <div>
        <button (click)="dec(item.id)">-</button>
        <button (click)="inc(item.id)">+</button>
        <button (click)="remove(item.id)">Remove</button>
      </div>
    </div>
    <div *ngIf="items().length > 0">
      <strong>Total: ₹{{ total() }}</strong>
      <button (click)="clear()">Clear</button>
      <button (click)="pay()">Pay</button>
    </div>
  `
})
export class CartComponent {
  constructor(private cart: CartService) {}

  items() { return this.cart.items(); }
  total() { return this.cart.totalAmount(); }
  clear() { this.cart.clear(); }
  inc(id: number) { this.cart.addById(id); }
  dec(id: number) { this.cart.decrement(id); }
  remove(id: number) { this.cart.remove(id); }
  pay() { alert('Demo payment!'); }
}
