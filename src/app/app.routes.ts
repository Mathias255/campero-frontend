import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductosComponent } from './components/productos/productos';
import { CarritoComponent } from './components/carrito/carrito';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'menu', component: ProductosComponent },
  { path: 'carrito', component: CarritoComponent } // Esta línea activa la página
];