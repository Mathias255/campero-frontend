import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; 
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class CarritoComponent {
  private cartService = inject(CartService);

  // Mantenemos las referencias al servicio
  cartItems = this.cartService.items;
  total = this.cartService.total;
  
  numFactura = Math.floor(Math.random() * 9000) + 1000;
  fecha = new Date();

  async descargarPDF() {
    const DATA = document.getElementById('factura-digital');
    
    if (DATA) {
      try {
        // Configuramos html2canvas para una captura limpia
        const canvas = await html2canvas(DATA, { 
          scale: 3, // Aumentamos escala para mejor resolución en el PDF
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff' // Asegura fondo blanco
        });

        const imgWidth = 190;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const contentDataURL = canvas.toDataURL('image/png');
        
        const pdf = new jsPDF('p', 'mm', 'a4');
        const position = 10; // Margen superior

        pdf.addImage(contentDataURL, 'PNG', 10, position, imgWidth, imgHeight);
        pdf.save(`Factura_Campero_${this.numFactura}.pdf`);
      } catch (error) {
        console.error('Error al generar el PDF:', error);
      }
    }
  }

  limpiarCarrito() {
    // Es buena práctica pedir confirmación antes de vaciar
    if (confirm('¿Deseas limpiar el carrito y realizar una nueva compra?')) {
      this.cartService.clearCart();
    }
  }
}