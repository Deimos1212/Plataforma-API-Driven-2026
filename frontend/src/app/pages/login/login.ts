import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Api } from '../../services/api';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private api: Api,
    private router: Router
  ) {}

  login() {

    this.api.login({
      email: this.email,
      password: this.password
    })
    .subscribe({
      next: (response: any) => {

        localStorage.setItem(
          'token',
          response.token
        );

        localStorage.setItem(
  'role',
  response.role
);

localStorage.setItem(
  'name',
  response.name
);

        localStorage.setItem(
  'role',
  response.role
);

        alert('Login exitoso');

        this.router.navigate(['/dashboard']);

      },

      error: (err) => {

        console.error(err);

        alert('Credenciales incorrectas');

      }
    });

  }

}