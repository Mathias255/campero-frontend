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
  subtotal = this.cartService.subtotal;
  iva = this.cartService.iva;
  total = this.cartService.totalFinal;

  quitar(index: number) { this.cartService.removeItem(index); }

  generarFactura() {
    const doc = new jsPDF();
    
    // Encabezado con el Verde Lima que elegiste (#a4b01d)
    doc.setTextColor(164, 176, 29); 
    doc.setFontSize(22);
    doc.text('COMPROBANTE DE VENTA', 105, 20, { align: 'center' });

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Fecha: ${new Date().toLocaleString()}`, 14, 30);
    doc.text('Establecimiento: Matriz Campero Online', 14, 35);
    doc.text('RUC: 1790012345001', 14, 40);

    // Tabla de productos
    const body = this.items().map(p => [p.nombre, '1', `$${p.precio.toFixed(2)}`, `$${p.precio.toFixed(2)}`]);

    autoTable(doc, {
      startY: 45,
      head: [['Descripción', 'Cant.', 'P. Unitario', 'Subtotal']],
      body: body,
      headStyles: { fillColor: [243, 146, 0] }, // Naranja
      theme: 'grid'
    });

    // Sección de Totales (Posicionada después de la tabla)
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    
    // Alineación a la derecha para los totales
    doc.text(`Subtotal 0%: $0.00`, 140, finalY);
    doc.text(`Subtotal 15%: $${this.subtotal().toFixed(2)}`, 140, finalY + 7);
    doc.text(`IVA 15%: $${this.iva().toFixed(2)}`, 140, finalY + 14);
    
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(`TOTAL A PAGAR: $${this.total().toFixed(2)}`, 140, finalY + 24);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('¡Gracias por preferir el sabor Campero!', 105, finalY + 40, { align: 'center' });

    doc.save('Factura_Campero.pdf');
  }
}