import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './core/header/header';
import { FooterComponent } from './core/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, FooterComponent],
  templateUrl: './app.html',
})
export class App {}