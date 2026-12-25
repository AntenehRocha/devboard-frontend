import { Component, inject } from '@angular/core';
import {authClient} from '../auth-client';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  private router = inject(Router);

  email: string = '';
  password: string = '';

  async loginUsuario() {
    const {data, error} = await authClient.signIn.email({
      email: this.email,
      password: this.password
    });

    if (error) {
      alert(error.message);
      return;
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  async loginGoogle() {
    const {data, error} = await authClient.signIn.social({
      provider: "google",
      callbackURL: "http://localhost:4200/dashboard"

    })

    if (error) {
      alert(error.message);
      return;
    }
  }
}
