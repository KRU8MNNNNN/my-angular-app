import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css']
})
export class User implements OnInit {

  auth = inject(Auth);

  user: any = null;
  loading = true;

  ngOnInit(): void {

    this.auth.getUser().subscribe({
      next: (res: any) => {
        this.user = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });

  }
}