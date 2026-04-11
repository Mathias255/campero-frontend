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
  // 1. Estado de la categoría seleccionada (Inicia en 'Promociones' como en la foto)
  categoriaActual = signal<string>('Promociones');

  // 2. Categorías expandidas a 11 (Basado en image_fa1d14.png)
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

  // 3. Base de datos de productos (Asegúrate de que 'categoria' coincida con el 'id' de arriba)
  allProducts = signal([
    { nombre: 'Combo Súper Futbolero', precio: 14.99, imagen: 'assets/individuales/Combo Campero.webp', categoria: 'Promociones' },
    { nombre: '7 Presas Solas', precio: 10.99, imagen: 'assets/Familiares/Familiar 7 Presas.webp', categoria: 'Familiares' },
    { nombre: '11 Piezas Banquetes', precio: 15.50, imagen: 'assets/Familiares/11 Piezas.webp', categoria: 'Banquetes' },
    { nombre: 'Combo Mr. Pollo', precio: 6.50, imagen: 'assets/individuales/Combo Mr Pollo.webp', categoria: 'Mixes' },
    { nombre: 'Coca Cola 400 ml', precio: 1.50, imagen: 'assets/bebidas/Coca Cola 400 ml.webp', categoria: 'Bebidas' },
    { nombre: 'Choco Mojada', precio: 2.50, imagen: 'assets/postres/ChocoMojada.webp', categoria: 'Postres' },
    { nombre: 'Papas Fritas Grandes', precio: 2.99, imagen: 'assets/SNACKS/Papas Fritas.webp', categoria: 'Extras' }
  ]);

  // 4. Filtrado automático reactivo
  productosFiltrados = computed(() => 
    this.allProducts().filter(p => p.categoria === this.categoriaActual())
  );

  // 5. Método para cambiar de categoría
  filtrar(id: string) {
    this.categoriaActual.set(id);
  }
}