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
  categoriaActual = signal<string>('PROMOCIONES');

  categorias = [
    { id: 'PROMOCIONES', nombre: 'Promos', icon: 'assets/Promociones/Lunch Campero.webp' },
    { id: 'FAMILIARES', nombre: 'Familia', icon: 'assets/Familiares/camperobot.webp' },
    { id: 'INDIVIDUALES', nombre: 'Individual', icon: 'assets/individuales/Combo Campero.webp' },
    { id: 'BANQUETES', nombre: 'Banquetes', icon: 'assets/banquetes/Banquetazo Crunch.webp' },
    { id: 'SNACKS', nombre: 'Snacks', icon: 'assets/SNACKS/6 Alitas Solas.webp' },
    { id: 'BEBIDAS', nombre: 'Bebidas', icon: 'assets/bebidas/Coca Cola 400 ml.webp' },
    { id: 'POSTRES', nombre: 'Postres', icon: 'assets/postres/ChocoMojada.webp' },
    { id: 'EXTRAS', nombre: 'Extras', icon: 'assets/Extras/PapaFritaNormal.webp' }
  ];

  productos: Producto[] = [
    // --- PROMOCIONES ---
    { nombre: '7 Presas Solas', precio: 10.99, imagen: 'assets/Promociones/7 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: '11 Pieszas', precio: 15.50, imagen: 'assets/Promociones/11 pieszas.webp', categoria: 'PROMOCIONES' },
    { nombre: '12 Presas Solas', precio: 17.99, imagen: 'assets/Promociones/12 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Mr. Pollo', precio: 6.50, imagen: 'assets/Promociones/Combo Mr. Pollo.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Super Futbolero', precio: 14.99, imagen: 'assets/Promociones/Combo Super Futbolero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Comparte 6 Presas', precio: 11.50, imagen: 'assets/Promociones/Comparte 6 Presas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Lunch Campero', precio: 5.75, imagen: 'assets/Promociones/Lunch Campero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Super Incaperable', precio: 12.00, imagen: 'assets/Promociones/Super Incaperable.webp', categoria: 'PROMOCIONES' },

    // --- FAMILIARES ---
    { nombre: 'Campero Bot', precio: 0.00, imagen: 'assets/Familiares/camperobot.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo 5 Presas', precio: 10.50, imagen: 'assets/Familiares/Combo 5 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo Familiar 9 Presas', precio: 21.99, imagen: 'assets/Familiares/Combo Familiar 9 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Combo Medio Pollo', precio: 9.50, imagen: 'assets/Familiares/Combo medio pollo.webp', categoria: 'FAMILIARES' },
    { nombre: 'Comparte el Sabor', precio: 18.00, imagen: 'assets/Familiares/comparteelsaborcampero.webp', categoria: 'FAMILIARES' },
    { nombre: 'Completo Familiar', precio: 25.00, imagen: 'assets/Familiares/Completo Familiar.webp', categoria: 'FAMILIARES' },
    { nombre: 'Coparte 8 Presas', precio: 18.50, imagen: 'assets/Familiares/Coparte 8 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Coparte 10 Preas', precio: 23.50, imagen: 'assets/Familiares/Coparte 10 preas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 5 Presas', precio: 11.25, imagen: 'assets/Familiares/Familiar 5 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 7 Presas', precio: 14.99, imagen: 'assets/Familiares/Familiar 7 Presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Familiar 12 Presas', precio: 27.99, imagen: 'assets/Familiares/Familiar 12 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Mix 7 Presas', precio: 15.50, imagen: 'assets/Familiares/Mix 7 presas.webp', categoria: 'FAMILIARES' },
    { nombre: 'Super Combo 8 Presas', precio: 19.50, imagen: 'assets/Familiares/Super Combo 8 presas.webp', categoria: 'FAMILIARES' },

    // --- INDIVIDUALES ---
    { nombre: 'Combo Campero', precio: 6.99, imagen: 'assets/individuales/Combo Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Express', precio: 5.50, imagen: 'assets/individuales/Combo Express.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Super Campero', precio: 8.50, imagen: 'assets/individuales/Combo Super Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Tazón Campero', precio: 7.25, imagen: 'assets/individuales/Combo Tazon Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Loncherita', precio: 4.50, imagen: 'assets/individuales/Loncherita.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Tazón Papa Fiesta', precio: 3.99, imagen: 'assets/individuales/Tazon papa Fiesta.webp', categoria: 'INDIVIDUALES' },

    // --- BANQUETES ---
    { nombre: 'Banquetazo Crunch', precio: 22.50, imagen: 'assets/banquetes/Banquetazo Crunch.webp', categoria: 'BANQUETES' },
    { nombre: 'Combo Familiar', precio: 20.00, imagen: 'assets/banquetes/Combo Familiar.webp', categoria: 'BANQUETES' },
    { nombre: 'Combo Compartir', precio: 14.50, imagen: 'assets/banquetes/combocompartir.webp', categoria: 'BANQUETES' },
    { nombre: 'Full Familiar', precio: 26.00, imagen: 'assets/banquetes/Full Familiar.webp', categoria: 'BANQUETES' },

    // --- SNACKS ---
    { nombre: '6 Alitas Solas', precio: 5.99, imagen: 'assets/SNACKS/6 Alitas Solas.webp', categoria: 'SNACKS' },
    { nombre: '18 Alitas Solas', precio: 14.50, imagen: 'assets/SNACKS/18 alitas Solas.webp', categoria: 'SNACKS' },
    { nombre: 'Burger Mix', precio: 6.25, imagen: 'assets/SNACKS/Burger Mix.webp', categoria: 'SNACKS' },
    { nombre: 'Chicken Roll', precio: 4.99, imagen: 'assets/SNACKS/Chicken Roll.webp', categoria: 'SNACKS' },
    { nombre: 'Combo 6 Alitas', precio: 7.50, imagen: 'assets/SNACKS/Combo 6 Alitas.webp', categoria: 'SNACKS' },
    { nombre: 'Combo 12 Alitas', precio: 12.50, imagen: 'assets/SNACKS/Combo 12 Alitas.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Hamburguesa', precio: 6.99, imagen: 'assets/SNACKS/Combo Hamburguesa.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Mix 1', precio: 8.25, imagen: 'assets/SNACKS/Combo Mix 1.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Strips', precio: 7.99, imagen: 'assets/SNACKS/Combo Strips.webp', categoria: 'SNACKS' },
    { nombre: 'Combo Camperitos', precio: 5.50, imagen: 'assets/SNACKS/combocomperitos.webp', categoria: 'SNACKS' },
    { nombre: 'Cono Campero', precio: 2.99, imagen: 'assets/SNACKS/Cono Campero.webp', categoria: 'SNACKS' },

    // --- BEBIDAS ---
    { nombre: 'Coca Cola 400ml', precio: 1.25, imagen: 'assets/bebidas/Coca Cola 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Coca Zero 400ml', precio: 1.25, imagen: 'assets/bebidas/Coca Zero 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Coca Cola 175ml', precio: 0.75, imagen: 'assets/bebidas/CocaCola175Ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Coca ZERO Familiar', precio: 2.50, imagen: 'assets/bebidas/CocaColaZEROFamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fanta 400ml', precio: 1.25, imagen: 'assets/bebidas/Fanta 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fanta Familiar', precio: 2.50, imagen: 'assets/bebidas/fantafamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fuzee Tea Botella', precio: 1.50, imagen: 'assets/bebidas/Fuzee Te  en botella.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Guanábana', precio: 1.75, imagen: 'assets/bebidas/JugoGuanabana.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Mora', precio: 1.75, imagen: 'assets/bebidas/JugoMora.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Naranjilla', precio: 1.75, imagen: 'assets/bebidas/JugoNaranjilla.webp', categoria: 'BEBIDAS' },
    { nombre: 'Schweppes con Gas', precio: 1.50, imagen: 'assets/bebidas/Schweppes con gas.webp', categoria: 'BEBIDAS' },
    { nombre: 'Sprite 400ml', precio: 1.25, imagen: 'assets/bebidas/Sprite 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Sprite Familiar', precio: 2.50, imagen: 'assets/bebidas/SpriteFamiliar.webp', categoria: 'BEBIDAS' },

    // --- POSTRES ---
    { nombre: 'Choco Mojada', precio: 2.99, imagen: 'assets/postres/ChocoMojada.webp', categoria: 'POSTRES' },
    { nombre: 'Gelatina Sabores', precio: 1.50, imagen: 'assets/postres/Gelatinadesabores.webp', categoria: 'POSTRES' },
    { nombre: 'Muss Chocolate', precio: 2.50, imagen: 'assets/postres/MussChocolate.webp', categoria: 'POSTRES' },
    { nombre: 'Tres Leches', precio: 3.25, imagen: 'assets/postres/Tresleches.webp', categoria: 'POSTRES' },

    // --- EXTRAS ---
    { nombre: 'Arroz Familiar', precio: 3.50, imagen: 'assets/Extras/arrozfamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Consomé', precio: 1.50, imagen: 'assets/Extras/consome.webp', categoria: 'EXTRAS' },
    { nombre: 'Ensalada Col Familiar', precio: 3.99, imagen: 'assets/Extras/EnsaladadeColFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Menestra Fréjoles', precio: 3.99, imagen: 'assets/Extras/MenestraFrejosFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Menestra Lenteja', precio: 1.50, imagen: 'assets/Extras/Menestralenteja.webp', categoria: 'EXTRAS' },
    { nombre: 'Papa Frita Jumbo', precio: 2.99, imagen: 'assets/Extras/PapaFritaJumbo.webp', categoria: 'EXTRAS' },
    { nombre: 'Papa Frita Normal', precio: 1.75, imagen: 'assets/Extras/PapaFritaNormal.webp', categoria: 'EXTRAS' },
    { nombre: 'Porción de Ají', precio: 0.50, imagen: 'assets/Extras/porciondeaji.webp', categoria: 'EXTRAS' }
  ];

  productosFiltrados = computed(() => 
    this.productos.filter(p => p.categoria === this.categoriaActual())
  );

  cambiarCategoria(id: string) { this.categoriaActual.set(id); }
  agregar(p: Producto) { this.cartService.addToCart(p); }
}