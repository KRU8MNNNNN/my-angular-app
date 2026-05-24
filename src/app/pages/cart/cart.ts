import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart {

  cart: any[] = [];

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  remove(id: number) {
    this.cart = this.cart.filter(x => x.id !== id);
    this.saveCart();
  }

  plus(id: number) {
    const item = this.cart.find(x => x.id === id);
    if (item) item.qty++;
    this.saveCart();
  }

  minus(id: number) {
    const item = this.cart.find(x => x.id === id);

    if (item) {
      item.qty--;
      if (item.qty <= 0) {
        this.remove(id);
        return;
      }
    }

    this.saveCart();
  }

  get total() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }
}