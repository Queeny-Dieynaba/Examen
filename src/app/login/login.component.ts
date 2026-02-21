import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';   // ✅ cohérent avec le backend et le service
  password = '';

  constructor(private loginService: LoginService, private router: Router) {}

  login(): void {
    const credentials = {
      username: this.username,
      password: this.password
    };

    this.loginService.login(credentials).subscribe({
      next: (response) => {
        console.log('Réponse backend:', response);
        alert('Connexion réussie !');

        if (response.role === 'secretaire') {
          this.router.navigate(['/dashboard-secretaire']);
        } else if (response.role === 'medecin') {
          this.router.navigate(['/dashboard-medecin', response.id]);
        }
      },
      error: (error) => {
        console.error('Erreur backend:', error);
        alert('Échec de la connexion. Vérifiez vos identifiants.');
      }
    });
  }
}
