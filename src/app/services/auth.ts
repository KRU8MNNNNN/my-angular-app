import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  api = 'https://api.everrest.educata.dev';

  signIn(data: any) {
    return this.http.post(`${this.api}/auth/login`, data);
  }

  signUp(data: any) {
    return this.http.post(`${this.api}/auth/register`, data);
  }

  getUser() {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      api_key: 'system'
    });

    return this.http.get(`${this.api}/auth`, { headers });
  }
}