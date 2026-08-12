import { Routes } from '@angular/router';
import { LoginPage } from './components/login-page/login-page';
import { RegisterPage } from './components/register-page/register-page';
import { AboutPage } from './components/about-page/about-page';
import { ContactPage } from './components/contact-page/contact-page';
import { HomePage } from './components/home-page/home-page';
import { ProductsPage } from './components/products-page/products-page';

// import { NgModule } from '@angular/core';

export const routes: Routes = [
  {path:"",component:HomePage},
  {path:"login",component:LoginPage},
  {path:"register",component:RegisterPage},
  {path:"about",component:AboutPage},
  {path:"contact",component:ContactPage},
  {path:"view-product",component:ProductsPage},
];


// @NgModule({
//   imports:[],
//   exports:[]
// })
// export class Router{

// }
