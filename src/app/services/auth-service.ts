import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs/internal/operators/map';
import { UsuarioService } from './usuario-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private servicioUsuario = inject(UsuarioService);

  //Declarar un signal que indique si el usuario esta logueado
  sesionIniciada = signal<boolean>(localStorage.getItem('sesion') === 'true');

  login(email: string, password: string): Observable<boolean> {
    return this.servicioUsuario.getUsuarios().pipe(
      map((usuarios) => {
        const usuarioCoincide = usuarios.find((u) => u.email === email && u.password === password);
        if (usuarioCoincide) {
          localStorage.setItem('sesion', 'true');

          localStorage.setItem('user', JSON.stringify(usuarioCoincide));

          this.sesionIniciada.set(true);

          return true;
        }
        return false;
      }),
    );
  }

  logout() {
    localStorage.removeItem('sesion');
    localStorage.removeItem('user');
    localStorage.removeItem('rol');
    this.sesionIniciada.set(false);
  }
}
