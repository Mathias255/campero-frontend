import { Component, inject, AfterViewInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements AfterViewInit {

  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  ngAfterViewInit(): void {

    // 🔥 SOLO se ejecuta en navegador (NO en SSR)
    if (isPlatformBrowser(this.platformId)) {

      const element = document.querySelector('#camperoCarousel');

      if (element) {
        new bootstrap.Carousel(element, {
          interval: 2500,
          ride: 'carousel',
          pause: false,
          wrap: true,
          touch: true
        });
      }

    }
  }

  irAlMenu(): void {
    this.router.navigate(['/productos']);
  }
}