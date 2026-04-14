import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  // CORRECCIÓN: Debe apuntar a navbar.html, NO a carrito.html
  templateUrl: './navbar.html', 
  styleUrl: './navbar.css'
})
// CORRECCIÓN: Asegúrate de que diga 'export class'
export class NavbarComponent {
  private cartService = inject(CartService);

  cartCount = computed(() => this.cartService.items().length);
}