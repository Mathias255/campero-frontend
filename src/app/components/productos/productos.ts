// ============================================================
// COMPONENTE: PRODUCTOS (MENÚ DE PRODUCTOS)
// ============================================================
// Este componente muestra el catálogo completo de productos de Pollo Campero,
// organizados por categorías, permitiendo filtrar y agregar al carrito

// Importación de decoradores y funciones núcleo de Angular
import { Component, inject, signal, computed } from '@angular/core';

// Importación del servicio de carrito y la interfaz Producto
import { CartService, Producto } from '../../services/cart';

// Importación de directivas comunes de Angular (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';

// ============================================================
// DECORADOR @Component
// ============================================================
// Define los metadatos del componente Angular
@Component({
  selector: 'app-productos',           // Nombre del selector HTML para usar este componente
  standalone: true,                   // Componente independiente (no necesita NgModule)
  imports: [CommonModule],            // Módulos/directivas que usa este componente
  templateUrl: './productos.html',    // Ruta del archivo HTML asociado
  styleUrls: ['./productos.css']      // Ruta del archivo de estilos CSS asociado
})

// ============================================================
// CLASE PRINCIPAL DEL COMPONENTE
// ============================================================
export class ProductosComponent {
  
  // ============================================================
  // INYECCIÓN DE DEPENDENCIAS
  // ============================================================
  // Inyección del servicio CartService usando la función inject()
  // private: Solo accesible dentro de esta clase
  private cartService = inject(CartService);
  
  // ============================================================
  // ESTADO REACTIVO (SEÑALES)
  // ============================================================
  
  // Señal que almacena la categoría actualmente seleccionada
  // Tipo: string (ej: 'PROMOCIONES', 'FAMILIARES', etc.)
  // Valor por defecto: 'PROMOCIONES' (se muestra al abrir la app)
  categoriaActual = signal<string>('PROMOCIONES');

  // ============================================================
  // CONFIGURACIÓN DE CATEGORÍAS (DATOS ESTÁTICOS)
  // ============================================================
  // Array de objetos que define las categorías disponibles en el menú
  // Cada categoría tiene:
  // - id: Identificador único (coincide con la propiedad 'categoria' de Producto)
  // - nombre: Texto visible para el usuario (ej: 'Promos', 'Familia')
  // - icon: Ruta de la imagen del ícono de la categoría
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

  // ============================================================
  // CATÁLOGO DE PRODUCTOS (DATOS ESTÁTICOS)
  // ============================================================
  // Array que contiene TODOS los productos disponibles en el restaurante
  // Tipo: Producto[] (interfaz importada desde CartService)
  // Cada producto tiene:
  // - nombre: Nombre del producto
  // - precio: Precio en dólares (number)
  // - imagen: Ruta de la imagen del producto
  // - categoria: ID de la categoría a la que pertenece
  productos: Producto[] = [
    // --------------------------------------------------------
    // SECCIÓN: PROMOCIONES (8 productos)
    // --------------------------------------------------------
    { nombre: '7 presas solas', precio: 10.99, imagen: 'assets/Promociones/7 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: '11 piezas', precio: 15.50, imagen: 'assets/Promociones/11 pieszas.webp', categoria: 'PROMOCIONES' },
    { nombre: '12 presas solas', precio: 17.99, imagen: 'assets/Promociones/12 presas solas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Mr. Pollo', precio: 6.50, imagen: 'assets/Promociones/Combo Mr. Pollo.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Combo Super Futbolero', precio: 14.99, imagen: 'assets/Promociones/Combo Super Futbolero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Comparte 6 Presas', precio: 11.50, imagen: 'assets/Promociones/Comparte 6 Presas.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Lunch Campero', precio: 5.75, imagen: 'assets/Promociones/Lunch Campero.webp', categoria: 'PROMOCIONES' },
    { nombre: 'Super Incaperable', precio: 12.00, imagen: 'assets/Promociones/Super Incaperable.webp', categoria: 'PROMOCIONES' },

    // --------------------------------------------------------
    // SECCIÓN: FAMILIARES (13 productos)
    // --------------------------------------------------------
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

    // --------------------------------------------------------
    // SECCIÓN: INDIVIDUALES (6 productos)
    // --------------------------------------------------------
    { nombre: 'Combo Campero', precio: 7.25, imagen: 'assets/individuales/Combo Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Express', precio: 6.50, imagen: 'assets/individuales/Combo Express.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Super Campero', precio: 8.99, imagen: 'assets/individuales/Combo Super Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Combo Tazon Campero', precio: 5.99, imagen: 'assets/individuales/Combo Tazon Campero.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Loncherita', precio: 4.50, imagen: 'assets/individuales/Loncherita.webp', categoria: 'INDIVIDUALES' },
    { nombre: 'Tazon papa Fiesta', precio: 4.25, imagen: 'assets/individuales/Tazon papa Fiesta.webp', categoria: 'INDIVIDUALES' },

    // --------------------------------------------------------
    // SECCIÓN: BANQUETES (4 productos)
    // --------------------------------------------------------
    { nombre: 'Banquetazo Crunch', precio: 22.50, imagen: 'assets/banquetes/Banquetazo Crunch.webp', categoria: 'BANQUETES' },
    { nombre: 'Combo Familiar', precio: 20.00, imagen: 'assets/banquetes/Combo Familiar.webp', categoria: 'BANQUETES' },
    { nombre: 'combo compartir', precio: 14.50, imagen: 'assets/banquetes/combocompartir.webp', categoria: 'BANQUETES' },
    { nombre: 'Full Familiar', precio: 26.00, imagen: 'assets/banquetes/Full Familiar.webp', categoria: 'BANQUETES' },

    // --------------------------------------------------------
    // SECCIÓN: SNACKS (11 productos)
    // --------------------------------------------------------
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

    // --------------------------------------------------------
    // SECCIÓN: MIXES (4 productos)
    // --------------------------------------------------------
    { nombre: 'Combi Mix 2', precio: 8.50, imagen: 'assets/mixes/Combi Mix 2.webp', categoria: 'MIXES' },
    { nombre: 'Combo Full Campero', precio: 9.99, imagen: 'assets/mixes/Combo Full Campero.webp', categoria: 'MIXES' },
    { nombre: 'Mix Perfecto', precio: 7.99, imagen: 'assets/mixes/Mix Perfecto.webp', categoria: 'MIXES' },
    { nombre: 'Super Mix Fiesta', precio: 10.50, imagen: 'assets/mixes/Super Mix Fiesta.webp', categoria: 'MIXES' },

    // --------------------------------------------------------
    // SECCIÓN: BEBIDAS (13 productos)
    // --------------------------------------------------------
    { nombre: 'Coca Cola 400 ml', precio: 1.25, imagen: 'assets/bebidas/Coca Cola 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Coca Zero 400 ml', precio: 1.25, imagen: 'assets/bebidas/Coca Zero 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'CocaCola175Ml', precio: 0.75, imagen: 'assets/bebidas/CocaCola175Ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'CocaColaZEROFamiliar', precio: 2.50, imagen: 'assets/bebidas/CocaColaZEROFamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fanta 400 ml', precio: 1.25, imagen: 'assets/bebidas/Fanta 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'fantafamiliar', precio: 2.50, imagen: 'assets/bebidas/fantafamiliar.webp', categoria: 'BEBIDAS' },
    { nombre: 'Fuzee Te  en botella', precio: 1.50, imagen: 'assets/bebidas/Fuzee Te  en botella.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Guanabana', precio: 1.75, imagen: 'assets/bebidas/JugoGuanabana.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Mora', precio: 1.75, imagen: 'assets/bebidas/JugoMora.webp', categoria: 'BEBIDAS' },
    { nombre: 'Jugo Naranjilla', precio: 1.75, imagen: 'assets/bebidas/JugoNaranjilla.webp', categoria: 'BEBIDAS' },
    { nombre: 'Schweppes con gas', precio: 1.50, imagen: 'assets/bebidas/Schweppes con gas.webp', categoria: 'BEBIDAS' },
    { nombre: 'Sprite 400 ml', precio: 1.25, imagen: 'assets/bebidas/Sprite 400 ml.webp', categoria: 'BEBIDAS' },
    { nombre: 'Sprite Familiar', precio: 2.50, imagen: 'assets/bebidas/SpriteFamiliar.webp', categoria: 'BEBIDAS' },

    // --------------------------------------------------------
    // SECCIÓN: POSTRES (4 productos)
    // --------------------------------------------------------
    { nombre: 'Choco Mojada', precio: 2.99, imagen: 'assets/postres/ChocoMojada.webp', categoria: 'POSTRES' },
    { nombre: 'Gelatinadesabores', precio: 1.50, imagen: 'assets/postres/Gelatinadesabores.webp', categoria: 'POSTRES' },
    { nombre: 'MussChocolate', precio: 2.50, imagen: 'assets/postres/MussChocolate.webp', categoria: 'POSTRES' },
    { nombre: 'Tresleches', precio: 3.25, imagen: 'assets/postres/Tresleches.webp', categoria: 'POSTRES' },

    // --------------------------------------------------------
    // SECCIÓN: ENSALADAS (3 productos)
    // --------------------------------------------------------
    { nombre: 'Ensalada Latina', precio: 4.99, imagen: 'assets/ensaladas/Ensalada Latina.webp', categoria: 'ENSALADAS' },
    { nombre: 'Ensalada Latina Pollo', precio: 6.50, imagen: 'assets/ensaladas/EnsaladaLatinaPollo.webp', categoria: 'ENSALADAS' },
    { nombre: 'Ensaladas Mixta', precio: 4.50, imagen: 'assets/ensaladas/Ensaladas.webp', categoria: 'ENSALADAS' },

    // --------------------------------------------------------
    // SECCIÓN: EXTRAS (8 productos)
    // --------------------------------------------------------
    { nombre: 'Arroz Familiar', precio: 3.50, imagen: 'assets/Extras/arrozfamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Consome', precio: 1.50, imagen: 'assets/Extras/consome.webp', categoria: 'EXTRAS' },
    { nombre: 'Ensalada de ColFamiliar', precio: 3.99, imagen: 'assets/Extras/EnsaladadeColFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Menestra Frejos Familiar', precio: 3.50, imagen: 'assets/Extras/MenestraFrejosFamiliar.webp', categoria: 'EXTRAS' },
    { nombre: 'Menestra de lenteja', precio: 1.50, imagen: 'assets/Extras/Menestralenteja.webp', categoria: 'EXTRAS' },
    { nombre: 'Papa Frita Jumbo', precio: 2.99, imagen: 'assets/Extras/PapaFritaJumbo.webp', categoria: 'EXTRAS' },
    { nombre: 'Papa Frita Normal', precio: 1.75, imagen: 'assets/Extras/PapaFritaNormal.webp', categoria: 'EXTRAS' },
    { nombre: 'Porcion de aji', precio: 0.25, imagen: 'assets/Extras/porciondeaji.webp', categoria: 'EXTRAS' }
  ];

  // ============================================================
  // PROPIEDADES COMPUTADAS (SEÑALES DERIVADAS)
  // ============================================================
  
  // Señal computada que filtra los productos según la categoría actual
  // Se re-ejecuta automáticamente cuando 'categoriaActual' cambia
  // Retorna un nuevo array con los productos cuya categoría coincide
  productosFiltrados = computed(() => 
    this.productos.filter(p => p.categoria === this.categoriaActual())
  );

  // ============================================================
  // MÉTODOS PÚBLICOS
  // ============================================================
  
  /**
   * cambiarCategoria
   * Propósito: Cambia la categoría actualmente seleccionada
   * @param id - Identificador de la categoría (ej: 'PROMOCIONES', 'FAMILIARES')
   * Efecto: Actualiza la señal 'categoriaActual', lo que automáticamente
   *         actualiza 'productosFiltrados' y la vista
   */
  cambiarCategoria(id: string) {
    this.categoriaActual.set(id);
  }

  /**
   * agregar
   * Propósito: Agrega un producto al carrito de compras
   * @param p - Objeto Producto a agregar
   * Efecto: Llama al método addToCart del CartService
   *         El producto se añade con cantidad por defecto (1)
   */
  agregar(p: Producto) {
    this.cartService.addToCart(p);
  }
}