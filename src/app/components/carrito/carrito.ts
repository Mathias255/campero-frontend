import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class CarritoComponent { // <--- Asegúrate que diga "export class"
  private cartService = inject(CartService);

  cartItems = this.cartService.items;
  total = this.cartService.total;
  
  numFactura = Math.floor(Math.random() * 9000) + 1000;
  fecha = new Date();

  // Esta función DEBE ir dentro de las llaves de la clase
  descargarPDF() {
    const DATA = document.getElementById('factura-digital');
    if (DATA) {
      html2canvas(DATA, { scale: 2 }).then((canvas) => {
        const imgWidth = 208;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const contentDataURL = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        pdf.addImage(contentDataURL, 'PNG', 0, 0, imgWidth, imgHeight);
        pdf.save(`Factura_Campero_${this.numFactura}.pdf`);
      });
    }
  }

  limpiarCarrito() {
    this.cartService.clearCart();
  }
}