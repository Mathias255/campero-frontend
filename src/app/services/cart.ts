import { Injectable, signal, computed } from '@angular/core';

export interface Producto {
  nombre: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<Producto[]>([]);

  countItems = computed(() => this.cartItems().length);
  
  // El subtotal es la suma simple de los productos
  subtotal = computed(() => this.cartItems().reduce((acc, p) => acc + p.precio, 0));
  
  // Cálculo del IVA (15% en Ecuador)
  iva = computed(() => this.subtotal() * 0.15);
  
  // Total final con impuestos
  totalFinal = computed(() => this.subtotal() + this.iva());

  getCart() { return this.cartItems; }
  addToCart(product: Producto) { this.cartItems.update(items => [...items, product]); }
  removeItem(index: number) { this.cartItems.update(items => items.filter((_, i) => i !== index)); }
}