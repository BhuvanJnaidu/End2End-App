import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from './services/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header style="background:#0b1220;padding:12px;border-bottom:1px solid #1e2a44">
      <nav style="display:flex;justify-content:space-between;max-width:1100px;margin:auto">
        <a routerLink="/restaurants" routerLinkActive="active-link">Restaurants</a>
        <a routerLink="/cart" routerLinkActive="active-link">
          Cart ({{ cart.totalCount() }})
        </a>
      </nav>
    </header>
    <div style="max-width:1100px;margin:auto;padding:16px">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`a{color:#9fb4ff;text-decoration:none;margin-right:12px} a.active-link{color:white}`]
})
export class AppComponent {
  cart = inject(CartService);
}
