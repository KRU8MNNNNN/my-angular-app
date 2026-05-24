import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class Checkout {

  cart: any[] = [];
  success = false;

  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    address: new FormControl('')
  });

  ngOnInit() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
  }

  get total() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  submit() {
    if (!this.cart.length) return;

    this.success = true;
    localStorage.removeItem('cart');
    this.cart = [];
    this.form.reset();
  }
}