import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  isOpen = signal(false);

  isLoggedIn = signal(!!localStorage.getItem('token'));

  toggleMenu() {
    this.isOpen.set(!this.isOpen());
  }

  closeMenu() {
    this.isOpen.set(false);
  }

  logout() {
    localStorage.removeItem('token');

    this.isLoggedIn.set(false);
  }
}