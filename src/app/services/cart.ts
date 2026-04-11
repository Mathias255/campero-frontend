import { Injectable, signal, computed } from '@angular/core';

export interface Producto {
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Cambiamos el nombre a 'items' para que coincida con el componente
  public items = signal<Producto[]>([]);

  // Creamos la señal 'total'
  public total = computed(() => this.items().reduce((acc, p) => acc + p.precio, 0));

  getCart() { return this.items; }

  addToCart(product: Producto) {
    this.items.update(prev => [...prev, product]);
  }

  removeItem(index: number) {
    this.items.update(prev => prev.filter((_, i) => i !== index));
  }

  // Añadimos la función clearCart que faltaba
  clearCart() {
    this.items.set([]);
  }
}