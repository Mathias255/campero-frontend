import { Injectable, signal, computed } from '@angular/core';

// Definimos la interfaz aquí mismo
export interface Producto {
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
  cantidad?: number; //
}

@Injectable({ providedIn: 'root' })
export class CartService {
  // Inicializamos con el tipo Producto para matar el error 'unknown'
  public items = signal<Producto[]>([]);

  public subtotal = computed(() => this.items().reduce((acc, p) => acc + p.precio, 0));
  public iva = computed(() => this.subtotal() * 0.15);
  public total = computed(() => this.subtotal() + this.iva());

  addToCart(p: Producto) {
    this.items.update(prev => [...prev, p]);
  }

  clearCart() {
    this.items.set([]);
  }
}