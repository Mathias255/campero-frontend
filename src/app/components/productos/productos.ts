import { Component, inject } from '@angular/core';
import { CartService, Producto } from '../../services/cart';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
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
    { usuario: 'Mateo S.', comentario: '¡El sabor de siempre! El PDF de la factura me sirvió mucho.', estrellas: 5 },
    { usuario: 'Valeria R.', comentario: 'Los combos familiares son los mejores para los domingos.', estrellas: 5 },
    { usuario: 'Lucas G.', comentario: 'Muy rápida la web y el proceso de compra.', estrellas: 4 }
  ];

  agregar(p: Producto) {
    this.cartService.addToCart(p);
  }
}