import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {authClient} from '../auth-client';

@Component({
  imports: [FormsModule],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {

  name: string = '';
  email: string = '';
  password: string = '';

  async registrarUsuario() {
    const {data, error} = await authClient.signUp.email({
      name: this.name,
      email: this.email,
      password: this.password,
      callbackURL: "https://devboard.antenehrocha.xyz/login"
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert('Registro completado. Revisa tu correo electrónico para verificar tu cuenta.');
  }
}
