import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Usuario } from '../models/usuarios';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private http = inject(HttpClient);

  private API_USUARIOS = 'https://prueba-f8d9a-default-rtdb.firebaseio.com/';

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<{ [key: string]: Usuario }>(`${this.API_USUARIOS}/usuarios.json`).pipe(
      map((respuesta) => {
        if (!respuesta) {
          return [];
        }
        return Object.keys(respuesta).map((id) => {
          const usuarioConId = { ...respuesta[id], id: id };
          return usuarioConId;
        });
      }),
    );
  }

  //Método POST
  postUsuarios(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.API_USUARIOS}/usuarios.json`, usuario);
  }

  //Metodo PUT
  putUsuario(id: string, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario);
  }

  //Metodo Delete
  deleteUsuario(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_USUARIOS}/usuarios/${id}.json`);
  }
}
