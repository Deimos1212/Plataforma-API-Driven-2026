import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../../services/api';
import { Router } from '@angular/router';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  resumen: any = {};

usuarioActual = '';

fechaActual = '';

chart: any;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {

  this.usuarioActual =
    localStorage.getItem('name') || '';

this.fechaActual =
  new Date().toLocaleString();

  this.api.getResumen().subscribe({
      next: (data) => {

        console.log('DATOS RECIBIDOS:', data);

        this.resumen = data;

this.cdr.detectChanges();

this.createChart();

      },

      error: (err) => {
        console.error(err);
      }
    });

    

  }

createChart() {

  console.log('ADMINS:', this.resumen.admins);
  console.log('USERS:', this.resumen.users);

  const admins = this.resumen.admins;
  const users = this.resumen.users;

  if (this.chart) {
    this.chart.destroy();
  }

  this.chart = new Chart("usuariosChart", {

    type: 'pie',

    data: {

      labels: [
        'Administradores',
        'Usuarios'
      ],

      datasets: [{
        data: [admins, users]
      }]

    }

  });

}

  goUsers() {

    this.router.navigate(['/users']);

  }

  logout() {

    localStorage.clear();

    this.router.navigate(['/login']);

  }

}