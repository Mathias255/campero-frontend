import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css' // O styleLink si usas versiones anteriores
})
export class LoginComponent {
  // Aquí agregaremos la lógica de validación después
}