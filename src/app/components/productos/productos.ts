import { Component, inject } from '@angular/core';
import { CartService, Producto } from '../../services/cart';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.html'
})
export class ProductosComponent {
  private cartService = inject(CartService);

  productos: Producto[] = [
    { nombre: 'Super Incamperable', precio: 6.50, imagen: 'assets/super.png' },
    { nombre: 'Lunch Campero', precio: 4.99, imagen: 'assets/lunch.png' },
    { nombre: '11 presas solas', precio: 12.99, imagen: 'assets/11presas.png' },
    { nombre: 'Comparte 10 Presas', precio: 26.50, imagen: 'assets/10presas.png' }
  ];

  resenas = [
    { usuario: 'Mateo S.', comentario: '¡El mejor sabor! El nuevo diseño verde lima se ve genial.', estrellas: 5 },
    { usuario: 'Valeria R.', comentario: 'Poder descargar mi factura en PDF es súper útil.', estrellas: 5 }
  ];

  agregar(p: Producto) {
    this.cartService.addToCart(p);
  }
}