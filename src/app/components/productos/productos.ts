import { Component, inject, signal, computed } from '@angular/core';
import { CartService, Producto } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent {
  private cartService = inject(CartService);
  
  // Categoría por defecto al abrir la app
  categoriaActual = signal<string>('PROMOCIONES');

  // Configuración de la barra de categorías
  categorias = [
    { id: 'PROMOCIONES', nombre: 'Promos', icon: 'assets/Promociones/Lunch Campero.webp' },
    { id: 'FAMILIARES', nombre: 'Familia', icon: 'assets/Familiares/camperobot.webp' },
    { id: 'INDIVIDUALES', nombre: 'Individual', icon: 'assets/individuales/Combo Campero.webp' },
    { id: 'BANQUETES', nombre: 'Banquetes', icon: 'assets/banquetes/combocompartir.webp' },
    { id: 'SNACKS', nombre: 'Snacks', icon: 'assets/SNACKS/6 Alitas Solas.webp' },
    { id: 'MIXES', nombre: 'Mixes', icon: 'assets/mixes/Mix Perfecto.webp' },
    { id: 'BEBIDAS', nombre: 'Bebidas', icon: 'assets/bebidas/Coca Cola 400 ml.webp' },
    { id: 'POSTRES', nombre: 'Postres', icon: 'assets/postres/ChocoMojada.webp' },
    { id: 'ENSALADAS', nombre: 'Ensaladas', icon: 'assets/ensaladas/Ensaladas.webp' },
    { id: 'EXTRAS', nombre: 'Extras', icon: 'assets/Extras/PapaFritaNormal.webp' }
  ];

  productos: Producto[] = [
    // --- PROMOCIONES ---
    { nombre: '7 presas solas', precio: 10.99, imagen: 'assets/Promociones/7 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: '11 piezas', precio: 15.50, imagen: 'assets/Promociones/11 pieszas.webp', categoria: 'PROMOCIONES' },
    { nombre: '12 presas solas', precio: 17.99, imagen: 'assets/Promociones/12 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Mr. Pollo', precio: 6.50, imagen: 'assets/Promociones/Combo Mr. Pollo.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Super Futbolero', precio: 14.99, imagen: 'assets/Promociones/Combo Super Futbolero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Comparte 6 Presas', precio: 11.50, imagen: 'assets/Promociones/Comparte 6 Presas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Lunch Campero', precio: 5.75, imagen: 'assets/Promociones/Lunch Campero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Super Incaperable', precio: 12.00, imagen: 'assets/Promociones/Super Incaperable.webp', categoria: 'PROMOCIONES' },

    // --- FAMILIARES ---
    { nombre: 'Camperobot', precio: 28.50, imagen: 'assets/Familiares/camperobot.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo 5 presas', precio: 14.25, imagen: 'assets/Familiares/Combo 5 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo Familiar 9 presas', precio: 22.99, imagen: 'assets/Familiares/Combo Familiar 9 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo medio pollo', precio: 11.50, imagen: 'assets/Familiares/Combo medio pollo.webp', categoria: 'FAMILIARES' },
    { nombre: 'Comparte el sabor campero', precio: 15.99, imagen: 'assets/Familiares/comparteelsaborcampero.webp', categoria: 'FAMILIARES' },
    { nombre: 'Completo Familiar', precio: 25.00, imagen: 'assets/Familiares/Completo Familiar.webp', categoria: 'FAMILIARES' },
    { nombre: 'Coparte 8 presas', precio: 18.50, imagen: 'assets/Familiares/Coparte 8 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Coparte 10 preas', precio: 21.00, imagen: 'assets/Familiares/Coparte 10 preas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 5 presas', precio: 13.99, imagen: 'assets/Familiares/Familiar 5 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 7 Presas', precio: 16.50, imagen: 'assets/Familiares/Familiar 7 Presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 12 presas', precio: 26.99, imagen: 'assets/Familiares/Familiar 12 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Mix 7 presas', precio: 15.99, imagen: 'assets/Familiares/Mix 7 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Super Combo 8 presas', precio: 19.99, imagen: 'assets/Familiares/Super Combo 8 presas.webp', categoria: 'FAMILIARES' },

    // --- INDIVIDUALES ---
    { nombre: 'Combo Campero', precio: 7.25, imagen: 'assets/individuales/Combo Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Express', precio: 6.50, imagen: 'assets/individuales/Combo Express.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Super Campero', precio: 8.99, imagen: 'assets/individuales/Combo Super Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Tazon Campero', precio: 5.99, imagen: 'assets/individuales/Combo Tazon Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Loncherita', precio: 4.50, imagen: 'assets/individuales/Loncherita.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Tazon papa Fiesta', precio: 4.25, imagen: 'assets/individuales/Tazon papa Fiesta.webp', categoria: 'INDIVIDUALES' },

    // --- BANQUETES ---
    { nombre: 'Banquetazo Crunch', precio: 22.50, imagen: 'assets/banquetes/Banquetazo Crunch.webp', categoria: 'BANQUETES' },
    { nombre: 'Combo Familiar', precio: 20.00, imagen: 'assets/banquetes/Combo Familiar.webp', categoria: 'BANQUETES' },
    { nombre: 'combo compartir', precio: 14.50, imagen: 'assets/banquetes/combocompartir.webp', categoria: 'BANQUETES' },
    { nombre: 'Full Familiar', precio: 26.00, imagen: 'assets/banquetes/Full Familiar.webp', categoria: 'BANQUETES' },

    // --- SNACKS (Carpeta SNACKS) ---
    { nombre: '6 Alitas Solas', precio: 4.50, imagen: 'assets/SNACKS/6 Alitas Solas.webp', categoria: 'SNACKS' },
    { nombre: '18 alitas Solas', precio: 12.50, imagen: 'assets/SNACKS/18 alitas Solas.webp', categoria: 'SNACKS' },
    { nombre: 'Burger Mix', precio: 5.99, imagen: 'assets/SNACKS/Burger Mix.webp', categoria: 'SNACKS' },
    { nombre: 'Chicken Roll', precio: 3.50, imagen: 'assets/SNACKS/Chicken Roll.webp', categoria: 'SNACKS' },
    { nombre: 'Combo 6 Alitas', precio: 6.25, imagen: 'assets/SNACKS/Combo 6 Alitas.webp', categoria: 'SNACKS' },
    { nombre: 'Combo 12 Alitas', precio: 10.50, imagen: 'assets/SNACKS/Combo 12 Alitas.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Hamburguesa', precio: 6.99, imagen: 'assets/SNACKS/Combo Hamburguesa.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Mix 1', precio: 7.50, imagen: 'assets/SNACKS/Combo Mix 1.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Strips', precio: 6.50, imagen: 'assets/SNACKS/Combo Strips.webp', categoria: 'SNACKS' },
    { nombre: 'combocamperitos', precio: 5.75, imagen: 'assets/SNACKS/combocamperitos.webp', categoria: 'SNACKS' },
    { nombre: 'Cono Campero', precio: 3.25, imagen: 'assets/SNACKS/Cono Campero.webp', categoria: 'SNACKS' },

    // --- MIXES ---
    { nombre: 'Combi Mix 2', precio: 8.50, imagen: 'assets/mixes/Combi Mix 2.webp', categoria: 'MIXES' },
    { nombre: 'Combo Full Campero', precio: 9.99, imagen: 'assets/mixes/Combo Full Campero.webp', categoria: 'MIXES' },
    { nombre: 'Mix Perfecto', precio: 7.99, imagen: 'assets/mixes/Mix Perfecto.webp', categoria: 'MIXES' },
    { nombre: 'Super Mix Fiesta', precio: 10.50, imagen: 'assets/mixes/Super Mix Fiesta.webp', categoria: 'MIXES' },

    // --- BEBIDAS ---
    { nombre: 'Coca Cola 400 ml', precio: 1.25, imagen: 'assets/bebidas/Coca Cola 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Coca Zero 400 ml', precio: 1.25, imagen: 'assets/bebidas/Coca Zero 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'CocaCola175Ml', precio: 0.75, imagen: 'assets/bebidas/CocaCola175Ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'CocaColaZEROFamiliar', precio: 2.50, imagen: 'assets/bebidas/CocaColaZEROFamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fanta 400 ml', precio: 1.25, imagen: 'assets/bebidas/Fanta 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'fantafamiliar', precio: 2.50, imagen: 'assets/bebidas/fantafamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fuzee Te  en botella', precio: 1.50, imagen: 'assets/bebidas/Fuzee Te  en botella.webp', categoria: 'BEBIDAS' },
    { nombre: 'JugoGuanabana', precio: 1.75, imagen: 'assets/bebidas/JugoGuanabana.webp', categoria: 'BEBIDAS' },
    { nombre: 'JugoMora', precio: 1.75, imagen: 'assets/bebidas/JugoMora.webp', categoria: 'BEBIDAS' },
    { nombre: 'JugoNaranjilla', precio: 1.75, imagen: 'assets/bebidas/JugoNaranjilla.webp', categoria: 'BEBIDAS' },
    { nombre: 'Schweppes con gas', precio: 1.50, imagen: 'assets/bebidas/Schweppes con gas.webp', categoria: 'BEBIDAS' },
    { nombre: 'Sprite 400 ml', precio: 1.25, imagen: 'assets/bebidas/Sprite 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'SpriteFamiliar', precio: 2.50, imagen: 'assets/bebidas/SpriteFamiliar.webp', categoria: 'BEBIDAS' },

    // --- POSTRES ---
    { nombre: 'ChocoMojada', precio: 2.99, imagen: 'assets/postres/ChocoMojada.webp', categoria: 'POSTRES' },
    { nombre: 'Gelatinadesabores', precio: 1.50, imagen: 'assets/postres/Gelatinadesabores.webp', categoria: 'POSTRES' },
    { nombre: 'MussChocolate', precio: 2.50, imagen: 'assets/postres/MussChocolate.webp', categoria: 'POSTRES' },
    { nombre: 'Tresleches', precio: 3.25, imagen: 'assets/postres/Tresleches.webp', categoria: 'POSTRES' },

    // --- ENSALADAS ---
    { nombre: 'Ensalada Latina', precio: 4.99, imagen: 'assets/ensaladas/Ensalada Latina.webp', categoria: 'ENSALADAS' },
    { nombre: 'Ensalada Latina Pollo', precio: 6.50, imagen: 'assets/ensaladas/EnsaladaLatinaPollo.webp', categoria: 'ENSALADAS' },
    { nombre: 'Ensaladas Mixta', precio: 4.50, imagen: 'assets/ensaladas/Ensaladas.webp', categoria: 'ENSALADAS' },

    // --- EXTRAS ---
    { nombre: 'arrozfamiliar', precio: 3.50, imagen: 'assets/Extras/arrozfamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'consome', precio: 1.50, imagen: 'assets/Extras/consome.webp', categoria: 'EXTRAS' },
    { nombre: 'EnsaladadeColFamiliar', precio: 3.99, imagen: 'assets/Extras/EnsaladadeColFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'MenestraFrejosFamiliar', precio: 3.50, imagen: 'assets/Extras/MenestraFrejosFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Menestralenteja', precio: 1.50, imagen: 'assets/Extras/Menestralenteja.webp', categoria: 'EXTRAS' },
    { nombre: 'PapaFritaJumbo', precio: 2.99, imagen: 'assets/Extras/PapaFritaJumbo.webp', categoria: 'EXTRAS' },
    { nombre: 'PapaFritaNormal', precio: 1.75, imagen: 'assets/Extras/PapaFritaNormal.webp', categoria: 'EXTRAS' },
    { nombre: 'porciondeaji', precio: 0.25, imagen: 'assets/Extras/porciondeaji.webp', categoria: 'EXTRAS' }
  ];

  // Filtra los productos según la categoría seleccionada
  productosFiltrados = computed(() => 
    this.productos.filter(p => p.categoria === this.categoriaActual())
  );

  cambiarCategoria(id: string) {
    this.categoriaActual.set(id);
  }

  agregar(p: Producto) {
    this.cartService.addToCart(p);
  }
}