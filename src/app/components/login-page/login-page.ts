import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// interface LoginDetails{
//   username:string;
//   password:string
// }

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {

  loginDetails ={
    username: '',
    password: '',
  };

  onLogin() {
    console.log('UserName : ', this.loginDetails.username);
    console.log('Password : ', this.loginDetails.password);
    localStorage.setItem('UserName', this.loginDetails.username);
    localStorage.setItem('Password', this.loginDetails.password);
    this.loginDetails = {
      username: '',
      password: '',
    };
  }
}
