import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Api } from '../../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule
],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class UsersComponent implements OnInit {

  users: any[] = [];

page = 1;
totalPages = 1;

search = '';

sort = 'name';

selectedFile: File | null = null;

  name = '';
email = '';
password = '';
role = 'user';

editingId = '';

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    console.log('CONSTRUCTOR USERS');
  }
  logout() {

  localStorage.removeItem('token');

  this.router.navigate(['/login']);

}

goDashboard() {

  this.router.navigate(['/dashboard']);

}

exportToExcel() {

  const datos = this.users.map(user => ({
    Nombre: user.name,
    Email: user.email,
    Rol: user.role
  }));

  const worksheet = XLSX.utils.json_to_sheet(datos);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    'Usuarios'
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: 'xlsx',
    type: 'array'
  });

  const archivo = new Blob(
    [excelBuffer],
    {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    }
  );

  saveAs(
    archivo,
    'Usuarios.xlsx'
  );

}
exportToPDF() {

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('Reporte de Usuarios', 14, 15);

  const filas = this.users.map(user => [
    user.name,
    user.email,
    user.role
  ]);

  autoTable(doc, {
    head: [['Nombre', 'Email', 'Rol']],
    body: filas,
    startY: 25
  });

  doc.save('Usuarios.pdf');

}

onFileSelected(event: any) {

  if (event.target.files.length > 0) {

    this.selectedFile = event.target.files[0];

    this.api.uploadFile(this.selectedFile!).subscribe({

      next: (response: any) => {

        console.log(response);

        alert('Archivo subido correctamente');

      },

      error: (err) => {

        console.error(err);

        alert('Error al subir archivo');

      }

    });

  }

}

ngOnInit(): void {

  this.loadUsers();

}

onSearch() {

  this.page = 1;

  this.loadUsers();

}

onSortChange() {

  this.page = 1;

  this.loadUsers();

}

previousPage() {

  if (this.page > 1) {

    this.page--;

    this.loadUsers();

  }

}

nextPage() {

  if (this.page < this.totalPages) {

    this.page++;

    this.loadUsers();

  }

}

loadUsers() {

  this.api.getUsers(
    this.page,
    this.search,
    this.sort
  ).subscribe({

    next: (data: any) => {

      this.users = data.users;

      this.page = data.page;

      this.totalPages = data.totalPages;

      this.cdr.detectChanges();

    },

    error: (err) => {

      console.error(err);

    }

  });

}

  deleteUser(id: string) {

  if (!confirm('¿Eliminar usuario?')) {
    return;
  }

  this.api.deleteUser(id).subscribe({
    next: () => {

      this.users = this.users.filter(
        user => user._id !== id
      );

      alert('Usuario eliminado');
    },

    error: (err) => {
      console.error(err);
      alert('Error al eliminar');
    }
  });

}

editUser(user: any) {

  this.editingId = user._id;

  this.name = user.name;
  this.email = user.email;
  this.role = user.role;

}

cancelEdit() {

  this.editingId = '';

  this.name = '';
  this.email = '';
  this.password = '';
  this.role = 'user';

}

createUser() {

  const datosUsuario = {

    name: this.name,
    email: this.email,
    password: this.password,
    role: this.role

  };

  // EDITAR
  if (this.editingId) {

    this.api.updateUser(
      this.editingId,
      datosUsuario
    ).subscribe({

      next: () => {

        alert('Usuario actualizado');

        this.ngOnInit();

        this.editingId = '';

        this.name = '';
        this.email = '';
        this.password = '';
        this.role = 'user';

      },

      error: (err) => {

        console.error(err);

        alert('Error al actualizar');

      }

    });

    return;
  }

  // CREAR
  this.api.createUser(
    datosUsuario
  ).subscribe({

    next: () => {

      alert('Usuario creado');

      this.ngOnInit();

      this.name = '';
      this.email = '';
      this.password = '';
      this.role = 'user';

    },

    error: (err) => {

      console.error(err);

      alert('Error al crear usuario');

    }

  });

}

isAdmin() {

  return localStorage.getItem('role') === 'admin';

}

ngOnDestroy(): void {
  console.log('DESTROY USERS');
}}