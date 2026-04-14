import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; 
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
// Quitamos RouterLink de aquí si no lo usas en el HTML para evitar el Warning

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class CarritoComponent {
  private cartService = inject(CartService);

  cartItems = this.cartService.items;
  total = this.cartService.total;
  subtotal = this.cartService.subtotal;
  iva = this.cartService.iva;
  
  numFactura = Math.floor(Math.random() * 9000) + 1000;
  fecha = new Date();

  async descargarPDF() {
    const DATA = document.getElementById('factura-digital');
    if (DATA) {
      try {
        const canvas = await html2canvas(DATA, { scale: 3, useCORS: true });
        const imgWidth = 190;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const pdf = new jsPDF('p', 'mm', 'a4');
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, 10, imgWidth, imgHeight);
        pdf.save(`Factura_Campero_${this.numFactura}.pdf`);
      } catch (error) {
        console.error('Error:', error);
      }
    }
  }

  limpiarCarrito() {
    if (confirm('¿Deseas limpiar el carrito?')) {
      this.cartService.clearCart();
    }
  }
}