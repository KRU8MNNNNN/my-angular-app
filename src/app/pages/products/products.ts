import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products implements OnInit {

  http = inject(HttpClient);

  cars: any[] = [];
  loading = true;

  ngOnInit(): void {

    this.http.get<any>(
      'https://rentcar.stepprojects.ge/api/Car/paginated?pageIndex=1&pageSize=10'
    )
    .subscribe({
      next: (res) => {
        this.cars = res?.data || [];
        this.loading = false;
      },

      error: () => {
        this.cars = [];
        this.loading = false;
      }
    });

  }

  addToCart(car: any) {

    const cart = JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

    const existing = cart.find(
      (x: any) => x.id === car.id
    );

    if (existing) {
      existing.qty++;
    }
    else {

      cart.push({
        id: car.id,
        brand: car.brand,
        model: car.model,
        price: car.price,
        qty: 1
      });

    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );

  }

}