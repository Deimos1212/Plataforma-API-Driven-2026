import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class Api {

  private apiUrl =
    'http://localhost:3000/api/dashboard';

  constructor(
    private http: HttpClient
  ) { }

  getResumen() {
    return this.http.get(
      `${this.apiUrl}/resumen`
    );
  }

login(credentials: any) {
  return this.http.post(
    'http://localhost:3000/api/users/login',
    credentials
  );
}

getUsers(
  page: number = 1,
  search: string = '',
  sort: string = 'name'
) {

  return this.http.get(

    `http://localhost:3000/api/users?page=${page}&search=${search}&sort=${sort}`

  );

}

createUser(user: any) {

  return this.http.post(
    'http://localhost:3000/api/users',
    user
  );

}

updateUser(id: string, data: any) {

  const token = localStorage.getItem('token');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.put(
    `http://localhost:3000/api/users/${id}`,
    data,
    { headers }
  );
}

deleteUser(id: string) {

  const token = localStorage.getItem('token');

  console.log('TOKEN:', token);

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
  
  return this.http.delete(
    `http://localhost:3000/api/users/${id}`,
    { headers }
  );

  
}

uploadFile(file: File) {

  const formData = new FormData();

  formData.append('file', file);

  return this.http.post(
    'http://localhost:3000/api/users/upload',
    formData
  );

}

}