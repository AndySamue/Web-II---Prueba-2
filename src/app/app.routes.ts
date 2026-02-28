import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Registro } from './features/registro/registro';
import { Login } from './shared/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'registro', component: Registro },
  { path: 'login', component: Login },
];
