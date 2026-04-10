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

  // Signals computados para reactividad instantánea
  countItems = computed(() => this.cartItems().length);
  totalCompra = computed(() => this.cartItems().reduce((acc, p) => acc + p.precio, 0));

  getCart() {
    return this.cartItems;
  }

  addToCart(product: Producto) {
    this.cartItems.update(items => [...items, product]);
  }

  removeItem(index: number) {
    this.cartItems.update(items => items.filter((_, i) => i !== index));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}