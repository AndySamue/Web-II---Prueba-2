import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../services/usuario-service';
import { Usuario } from '../../models/usuarios';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private usuarioService = inject(UsuarioService);

  nombre = '';
  email = '';
  password = '';

  registrar() {

    const nuevoUsuario: Usuario = {
      nombre: this.nombre,
      email: this.email,
      password: this.password
    };

    this.usuarioService.postUsuarios(nuevoUsuario).subscribe({
      next: () => {
        alert('Usuario registrado correctamente 🔥');
        this.nombre = '';
        this.email = '';
        this.password = '';
      },
      error: (err) => {
        console.error(err);
        alert('Error al registrar usuario');
      }
    });
  }
}
