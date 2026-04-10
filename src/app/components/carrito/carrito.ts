import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carrito.html'
})
export class CarritoComponent {
  private cartService = inject(CartService);

  items = this.cartService.getCart();
  total = this.cartService.totalCompra;

  quitar(index: number) {
    this.cartService.removeItem(index);
  }

  generarFactura() {
    const doc = new jsPDF();
    
    // Configuración estética del PDF
    doc.setFontSize(22);
    doc.setTextColor(0, 135, 81); // Verde Campero
    doc.text('POLLO CAMPERO - FACTURA', 105, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Fecha: ${new Date().toLocaleString()}`, 14, 30);
    doc.text('Punto de Venta: Campero Online Ecuador', 14, 35);

    // Generar Tabla
    const body = this.items().map(p => [p.nombre, `$${p.precio.toFixed(2)}`]);
    
    autoTable(doc, {
      startY: 45,
      head: [['Descripción del Plato', 'Precio Unitario']],
      body: body,
      headStyles: { fillColor: [243, 146, 0] }, // Naranja Campero
      styles: { fontSize: 11 }
    });

    // Total final
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`TOTAL NETO A PAGAR: $${this.total().toFixed(2)}`, 14, finalY);

    doc.setFontSize(10);
    doc.text('¡Gracias por tu compra! Tu pedido llegará en 30-40 min.', 105, finalY + 20, { align: 'center' });

    doc.save('Factura_Campero.pdf');
  }
}