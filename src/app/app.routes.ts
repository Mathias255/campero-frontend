import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductosComponent } from './components/productos/productos';
import { CarritoComponent } from './components/carrito/carrito';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Ruta raíz
  { path: 'productos', component: ProductosComponent }, // Ruta del menú
  { path: 'carrito', component: CarritoComponent },
  { path: '**', redirectTo: '' } // Redirección de seguridad
];