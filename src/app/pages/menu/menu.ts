import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {
  // Estado inicial en 'Promociones' como en la referencia
  categoriaActual = signal<string>('Promociones');

  // Listado oficial de 11 categorías
  categorias = [
    { id: 'Promociones', nombre: 'Promociones', img: 'assets/individuales/Combo Campero.webp' },
    { id: 'Familiares', nombre: 'Familiares', img: 'assets/Familiares/Familiar 7 Presas.webp' },
    { id: 'Banquetes', nombre: 'Banquetes', img: 'assets/Familiares/11 Piezas.webp' },
    { id: 'Mixes', nombre: 'Mixes', img: 'assets/individuales/Combo Mr Pollo.webp' },
    { id: 'Individuales', nombre: 'Individuales', img: 'assets/individuales/Combo Campero.webp' },
    { id: 'Snacks', nombre: 'Snacks', img: 'assets/SNACKS/6 Alitas Solas.webp' },
    { id: 'Presas Solas', nombre: 'Presas Solas', img: 'assets/Familiares/Familiar 7 Presas.webp' },
    { id: 'Ensalada', nombre: 'Ensalada', img: 'assets/SNACKS/Ensalada.webp' },
    { id: 'Extras', nombre: 'Extras', img: 'assets/SNACKS/Papas Fritas.webp' },
    { id: 'Postres', nombre: 'Postres', img: 'assets/postres/ChocoMojada.webp' },
    { id: 'Bebidas', nombre: 'Bebidas', img: 'assets/bebidas/Coca Cola 400 ml.webp' }
  ];

  // Base de datos de productos sincronizada con las categorías
  allProducts = signal([
    { nombre: 'Combo Campero', precio: 14.99, imagen: 'assets/individuales/Combo Campero.webp', categoria: 'Promociones' },
    { nombre: 'Familiar 7 Presas', precio: 10.99, imagen: 'assets/Familiares/Familiar 7 Presas.webp', categoria: 'Familiares' },
    { nombre: 'Banquete 11 Piezas', precio: 15.50, imagen: 'assets/Familiares/11 Piezas.webp', categoria: 'Banquetes' },
    { nombre: '6 Alitas Solas', precio: 5.99, imagen: 'assets/SNACKS/6 Alitas Solas.webp', categoria: 'Snacks' },
    { nombre: 'Coca Cola 400 ml', precio: 1.50, imagen: 'assets/bebidas/Coca Cola 400 ml.webp', categoria: 'Bebidas' },
    { nombre: 'Choco Mojada', precio: 2.50, imagen: 'assets/postres/ChocoMojada.webp', categoria: 'Postres' },
    { nombre: 'Papas Fritas', precio: 2.25, imagen: 'assets/SNACKS/Papas Fritas.webp', categoria: 'Extras' }
  ]);

  // Filtrado reactivo
  productosFiltrados = computed(() => 
    this.allProducts().filter(p => p.categoria === this.categoriaActual())
  );

  filtrar(id: string) {
    this.categoriaActual.set(id);
  }
}