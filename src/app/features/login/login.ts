import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);

  email = '';
  password = '';

  iniciarSesion() {

    this.authService.login(this.email, this.password)
      .subscribe({
        next: (exito) => {
          if (exito) {
            alert('Login correcto 🔥');
          } else {
            alert('Credenciales incorrectas ❌');
          }
        },
        error: () => {
          alert('Error en el servidor');
        }
      });

  }
}
