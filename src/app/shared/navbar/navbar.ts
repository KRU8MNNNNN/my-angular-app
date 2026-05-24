import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  token = localStorage.getItem('token');

  get cartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.reduce((sum: any, i: any) => sum + i.qty, 0);
  }

  logout() {
    localStorage.removeItem('token');
    location.href = '/signin';
  }
}