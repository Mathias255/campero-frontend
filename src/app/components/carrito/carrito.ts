// Importación de decoradores y funciones núcleo de Angular
import { Component, inject } from '@angular/core';

// Importación de directivas comunes de Angular (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';

// Importación del servicio de carrito desde la ruta especificada
import { CartService } from '../../services/cart'; 

// Importación de jsPDF para generar archivos PDF
import jsPDF from 'jspdf';

// Importación de html2canvas para convertir HTML en canvas (capturar imagen del DOM)
import html2canvas from 'html2canvas';

// Comentario indicando que se quitó RouterLink si no se usa en el HTML para evitar advertencias
// Quitamos RouterLink de aquí si no lo usas en el HTML para evitar el Warning

// Decorador @Component: define metadatos del componente Angular
@Component({
  selector: 'app-carrito',           // Nombre del selector HTML para usar este componente
  standalone: true,                   // Componente independiente (no necesita NgModule)
  imports: [CommonModule],            // Módulos/directivas que usa este componente
  templateUrl: './carrito.html',      // Ruta del archivo HTML asociado
  styleUrls: ['./carrito.css']        // Ruta del archivo de estilos CSS asociado
})

// Clase del componente CarritoComponent
export class CarritoComponent {
  
  // Inyección de dependencias usando la función inject() (nueva forma en Angular)
  private cartService = inject(CartService);

  // Señal o propiedad reactiva que contiene los items del carrito
  cartItems = this.cartService.items;
  
  // Señal o propiedad reactiva con el total del carrito
  total = this.cartService.total;
  
  // Señal o propiedad reactiva con el subtotal (sin IVA)
  subtotal = this.cartService.subtotal;
  
  // Señal o propiedad reactiva con el valor del IVA
  iva = this.cartService.iva;
  
  // Número de factura generado aleatoriamente entre 1000 y 9999
  numFactura = Math.floor(Math.random() * 9000) + 1000;
  
  // Fecha y hora actual al momento de crear el componente
  fecha = new Date();

  // Método asíncrono para descargar la factura como archivo PDF
  async descargarPDF() {
    
    // Obtiene el elemento del DOM con id 'factura-digital'
    const DATA = document.getElementById('factura-digital');
    
    // Verifica que el elemento exista
    if (DATA) {
      try {
        // Convierte el elemento HTML a canvas con escala 3x y permitiendo imágenes externas (CORS)
        const canvas = await html2canvas(DATA, { scale: 3, useCORS: true });
        
        // Calcula el ancho de la imagen en el PDF (190mm)
        const imgWidth = 190;
        
        // Calcula el alto proporcional de la imagen
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        // Crea nuevo documento PDF en orientación vertical, unidades mm, tamaño A4
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        // Agrega la imagen al PDF en posición (10mm, 10mm) con las dimensiones calculadas
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, 10, imgWidth, imgHeight);
        
        // Guarda el PDF con nombre que incluye el número de factura
        pdf.save(`Factura_Campero_${this.numFactura}.pdf`);
      } catch (error) {
        // Captura y muestra cualquier error en consola
        console.error('Error:', error);
      }
    }
  }

  // Método para limpiar todo el carrito de compras
  limpiarCarrito() {
    
    // Muestra un cuadro de confirmación al usuario
    if (confirm('¿Deseas limpiar el carrito?')) {
      
      // Si confirma, llama al servicio para vaciar el carrito
      this.cartService.clearCart();
    }
  }
}