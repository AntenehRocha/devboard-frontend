import {Component, inject, signal} from '@angular/core';
import {authClient} from '../auth-client';
import {Router} from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  private router = inject(Router);

  nombre = signal('');
  email = signal('');

  async ngOnInit() {
    const sesion = await authClient.getSession();

    console.log(sesion.data?.user);

    if (sesion.data) {
      this.nombre.set(sesion.data.user.name);
      this.email.set(sesion.data.user.email);
    }
  }

  async cerrarSesion() {
    const {data, error} = await authClient.signOut();

    if (error) {
      alert(error.message);
    } else {
      this.router.navigate(['/login']);
    }
  }
}
