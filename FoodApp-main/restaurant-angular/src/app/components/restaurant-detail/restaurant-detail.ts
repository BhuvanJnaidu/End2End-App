import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RestaurantService, Restaurant, Dish } from '../../services/restaurant';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-restaurant-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a routerLink="/restaurants">← Back</a>
    <div *ngIf="restaurant">
      <h2>{{ restaurant.name }} ({{ restaurant.rating }} ★)</h2>
      <p>{{ restaurant.cuisine }}</p>

      <div *ngFor="let d of restaurant.dishes" style="border:1px solid #ccc;margin:8px;padding:8px;border-radius:8px">
        <strong>{{ d.name }}</strong> - ₹{{ d.price }}
        <span *ngIf="d.veg"> (Veg)</span>
        <span *ngIf="!d.veg"> (Non-Veg)</span>
        <button (click)="add(d)">Add to Cart</button>
      </div>
    </div>
  `
})
export class RestaurantDetailComponent {
  restaurant?: Restaurant;

  constructor(private route: ActivatedRoute, private service: RestaurantService, private cart: CartService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.restaurant = this.service.getRestaurant(id);
  }

  add(d: Dish) {
    this.cart.add(d);
  }
}
