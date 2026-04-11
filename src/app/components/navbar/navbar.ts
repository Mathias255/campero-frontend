import { Component, inject, computed } from '@angular/core'; // Importamos computed
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  private cartService = inject(CartService);

  // Usamos 'computed' para contar los elementos de la señal 'items' en tiempo real
  cartCount = computed(() => this.cartService.items().length);
}