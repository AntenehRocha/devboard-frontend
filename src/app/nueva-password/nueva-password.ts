import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {authClient} from '../auth-client';
import {Router} from '@angular/router';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-nueva-password',
  styleUrl: './nueva-password.css',
  templateUrl: './nueva-password.html',
})
export class NuevaPassword {

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  password: string = '';
  confirmPassword: string = '';

  async cambiarPassword() {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      alert('El enlace no es válido o ha caducado');
      return;
    }
    const {data, error} = await authClient.resetPassword({
      token: token,
      newPassword: this.password,
    })

    if(error) {
      alert(error.message)
      return;
    } else {
      alert("Contraseña restablecida correctamente");
      this.router.navigate(['/login']);
    }
  }
}
