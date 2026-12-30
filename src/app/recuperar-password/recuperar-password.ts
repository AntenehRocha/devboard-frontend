import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {authClient} from '../auth-client';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-recuperar-password',
  styleUrl: './recuperar-password.css',
  templateUrl: './recuperar-password.html',
})
export class RecuperarPassword {

  email: string = '';

  async recuperarPassword() {
    const {data, error} = await authClient.requestPasswordReset({
      email: this.email,
      redirectTo: 'https://devboard.antenehrocha.xyz/nueva-password',
    });

    if(error) {
      alert(error.message);
    } else {
      alert("Si existe una cuenta asociada a este correo, recibirás un enlace para restablecer tu contraseña");
    }
  }
}
