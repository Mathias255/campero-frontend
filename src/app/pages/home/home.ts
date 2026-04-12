import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [], // Sin imports innecesarios para evitar warnings
  template: `
    <main class="home-wrapper">
      <section class="hero-section">
        <div class="container">
          <div class="row align-items-center min-vh-100 py-5">
            
            <div class="col-lg-6 text-center text-lg-start hero-content order-2 order-lg-1">
              <span class="badge-promo">¡Bienvenido a la Familia!</span>
              <h1 class="hero-title fw-bold mt-3 text-dark">
                El sabor que <br> <span class="text-campero">nos une</span> 🍗
              </h1>
              <p class="hero-description text-secondary mb-4">
                Disfruta del pollo más tierno, jugoso y crujiente de Ecuador. 
                Pide ahora y siente el sabor único de Campero en tu mesa.
              </p>
              
              <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                <button (click)="irAlMenu()" class="btn-campero-lg">
                  VER EL MENÚ
                </button>
                
                <a href="https://www.tiktok.com/@pollocampero" target="_blank" 
                   class="btn-outline-custom text-decoration-none d-flex align-items-center justify-content-center">
                  CONÓCENOS
                </a>
              </div>
            </div>

            <div class="col-lg-6 text-center order-1 order-lg-2 mb-5 mb-lg-0">
              <div class="hero-image-container">
                <div class="bg-glow"></div>
                <img src="assets/logo/combo.webp" alt="Combo Campero" class="img-fluid main-img">
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .home-wrapper { overflow-x: hidden; background: #ffffff; }
    .hero-section { min-height: 100vh; display: flex; align-items: center; background: white; }
    .hero-title { font-size: clamp(2.5rem, 8vw, 4.5rem); line-height: 1.1; font-weight: 800; }
    .text-campero { color: #ffb300; text-shadow: 2px 2px 0px #d32f2f; }
    .badge-promo { background: #d32f2f; color: white; padding: 8px 20px; border-radius: 50px; font-weight: 800; display: inline-block; }
    .btn-campero-lg { 
      background: #ff6f00; color: white; border: none; padding: 16px 35px; 
      border-radius: 12px; font-weight: bold; cursor: pointer; transition: 0.3s;
    }
    .btn-campero-lg:hover { background: #e65100; transform: translateY(-3px); }
    .btn-outline-custom { 
      border: 2px solid #d32f2f; color: #d32f2f; padding: 16px 35px; 
      border-radius: 12px; font-weight: bold;
    }
    .main-img { max-width: 100%; height: auto; animation: float 4s infinite ease-in-out; }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
  `]
})
export class HomeComponent {
  private router = inject(Router);

  irAlMenu() {
    this.router.navigate(['/productos']);
  }
}