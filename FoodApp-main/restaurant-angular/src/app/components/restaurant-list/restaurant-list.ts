import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RestaurantService, Restaurant } from '../../services/restaurant';

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div style="margin-bottom:16px">
      <input [(ngModel)]="search" placeholder="Search..." style="padding:8px;width:60%">
      <button (click)="toggleVeg()" [style.fontWeight]="vegOnly?'bold':'normal'">Veg</button>
      <button (click)="toggleNonVeg()" [style.fontWeight]="nonVegOnly?'bold':'normal'">Non-Veg</button>
      <select [(ngModel)]="sortBy">
        <option value="name">Sort by Name</option>
        <option value="rating">Sort by Rating</option>
        <option value="cuisine">Sort by Cuisine</option>
      </select>
    </div>

    <div style="display:grid;gap:12px">
      <a *ngFor="let r of filtered()" [routerLink]="['/restaurants', r.id]" 
         style="padding:12px;border:1px solid #ccc;border-radius:8px;text-decoration:none;color:white;background:#1a2238">
        <h3>{{ r.name }} <small>({{ r.rating }} ★)</small></h3>
        <p>{{ r.cuisine }}</p>
        <span *ngIf="r.veg">Veg </span>
        <span *ngIf="r.nonveg">Non-Veg</span>
      </a>
    </div>
  `
})
export class RestaurantListComponent {
  restaurants: Restaurant[] = [];
  search = '';
  vegOnly = false;
  nonVegOnly = false;
  sortBy: 'name'|'rating'|'cuisine' = 'name';

  constructor(private service: RestaurantService) {
    this.restaurants = service.getRestaurants();
  }

  toggleVeg() { this.vegOnly = !this.vegOnly; if (this.vegOnly) this.nonVegOnly = false; }
  toggleNonVeg() { this.nonVegOnly = !this.nonVegOnly; if (this.nonVegOnly) this.vegOnly = false; }

  filtered() {
    let r = this.restaurants.filter(x => {
      const q = this.search.toLowerCase();
      const matches = !q || x.name.toLowerCase().includes(q) || x.cuisine.toLowerCase().includes(q);
      const vegFilter = this.vegOnly ? x.veg : true;
      const nonVegFilter = this.nonVegOnly ? x.nonveg : true;
      return matches && vegFilter && nonVegFilter;
    });
    r.sort((a,b) => {
      if (this.sortBy === 'rating') return b.rating - a.rating;
      if (this.sortBy === 'cuisine') return a.cuisine.localeCompare(b.cuisine);
      return a.name.localeCompare(b.name);
    });
    return r;
  }
}
