import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class Signin {

  auth = inject(Auth);

  form = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  submit() {
    this.auth.signIn(this.form.value).subscribe((res: any) => {
      const token = res.token || res.access_token;
      localStorage.setItem('token', token);
      console.log(res);
    });
  }
}