import { Routes } from '@angular/router';
import { RestaurantListComponent } from './components/restaurant-list/restaurant-list';
import { RestaurantDetailComponent } from './components/restaurant-detail/restaurant-detail';
import { CartComponent } from './components/cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'restaurants', pathMatch: 'full' },
  { path: 'restaurants', component: RestaurantListComponent },
  { path: 'restaurants/:id', component: RestaurantDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: 'restaurants' }
];
