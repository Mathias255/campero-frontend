import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container d-flex align-items-center justify-content-center" style="min-height: 80vh;">
      <div class="text-center p-5 shadow-lg rounded-5 bg-white border-top border-warning border-5">
        <img src="assets/logo/PolloCampero_Logo.png" alt="Logo Campero" class="img-fluid mb-4" style="max-width: 280px;">
        <h1 class="fw-bold">¡El sabor que nos une! 🍗</h1>
        <button routerLink="/menu" class="btn-campero-lg mt-4">VER EL MENÚ</button>
      </div>
    </div>
  `,
  styles: [`
    .btn-campero-lg {
      background: linear-gradient(135deg, #f39200 0%, #ffb347 100%);
      color: white; border: none; border-radius: 50px;
      padding: 15px 45px; font-weight: bold; cursor: pointer; transition: 0.3s;
    }
    .btn-campero-lg:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(243, 146, 0, 0.4); }
  `]
})
export class HomeComponent {}