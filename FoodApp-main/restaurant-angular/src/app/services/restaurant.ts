import { Injectable } from '@angular/core';

export interface Dish { id: number; name: string; price: number; veg: boolean; }
export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  veg: boolean;
  nonveg: boolean;
  rating: number;
  dishes: Dish[];
}

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private storageKey = 'restaurants';

  private defaultRestaurants: Restaurant[] = [
    {
      id: 1,
      name: 'Spice Garden',
      cuisine: 'North Indian',
      veg: true,
      nonveg: false,
      rating: 4.6,
      dishes: [
        { id: 101, name: 'Paneer Butter Masala', price: 240, veg: true },
        { id: 102, name: 'Dal Makhani', price: 180, veg: true }
      ]
    },
    {
      id: 2,
      name: 'Coastal Catch',
      cuisine: 'Seafood',
      veg: false,
      nonveg: true,
      rating: 4.4,
      dishes: [
        { id: 201, name: 'Prawn Masala', price: 320, veg: false },
        { id: 202, name: 'Fish Fry', price: 260, veg: false }
      ]
    }
  ];

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultRestaurants));
    }
  }

  getRestaurants(): Restaurant[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  getRestaurant(id: number): Restaurant | undefined {
    return this.getRestaurants().find(r => r.id === id);
  }
}
