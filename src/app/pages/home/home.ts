import { Component } from '@angular/core';
import { ProductosComponent } from '../../components/productos/productos';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductosComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
}