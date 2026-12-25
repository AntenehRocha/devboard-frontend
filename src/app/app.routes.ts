import {Routes} from '@angular/router';
import {Login} from './login/login';
import {Registro} from './registro/registro';
import {Dashboard} from './dashboard/dashboard';
import {authGuard} from './guards/auth-guard';
import {RecuperarPassword} from './recuperar-password/recuperar-password';
import {NuevaPassword} from './nueva-password/nueva-password';

export const routes: Routes = [
  {
    path: '', redirectTo: 'login', pathMatch: 'full',
  },
  {
    path: 'login', component: Login
  },
  {
    path: 'registro', component: Registro
  },
  {
    path: 'dashboard', component: Dashboard, canActivate: [authGuard]
  },
  {
    path: 'recuperar-password',
    component: RecuperarPassword
  },
  {
    path: 'nueva-password',
    component: NuevaPassword
  }
];
