import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg shadow-sm">
      <div class="container">
        <a class="navbar-brand text-white fw-bold" routerLink="/">CAMPERO</a>
        <div class="ms-auto d-flex align-items-center">
          <a class="nav-link px-3" routerLink="/">Inicio</a>
          <a class="nav-link px-3" routerLink="/menu">Menú</a>
          <button class="btn btn-cart position-relative ms-2" routerLink="/carrito">
            🛒 Carrito
            @if (cartCount() > 0) {
              <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {{ cartCount() }}
              </span>
            }
          </button>
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  private cartService = inject(CartService);
  cartCount = this.cartService.countItems;
}