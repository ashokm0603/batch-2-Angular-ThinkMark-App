import { Component } from '@angular/core';
import { LoginPage } from '../login-page/login-page';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing-page',
  imports: [LoginPage, FormsModule],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {
  title: string = 'Welcome to Think Mart';

  skills = ['HTML', 'CSS', 'Js', 'react JS'];
}
