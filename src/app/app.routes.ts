import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductosComponent } from './components/productos/productos';
import { CarritoComponent } from './components/carrito/carrito';
// 1. Importamos el nuevo componente (Asegúrate de que la ruta de la carpeta sea correcta)
import { LoginComponent } from './components/login/login'; 

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'productos', component: ProductosComponent }, 
  { path: 'carrito', component: CarritoComponent },
  
  // 2. Agregamos la ruta para el login
  { path: 'login', component: LoginComponent }, 

  { path: '**', redirectTo: '' } 
];