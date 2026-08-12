import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgForOf, CurrencyPipe, UpperCasePipe, NgClass } from "@angular/common";
@Component({
  selector: 'app-products-page',
  imports: [NgForOf, CurrencyPipe, UpperCasePipe, NgClass],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})
export class ProductsPage {
  productDetails: any[] = [];

  isDisplay=false;

  constructor(private http: HttpClient) {}


  display(){
    this.isDisplay=this.isDisplay?false:true
  }

  ngOnInit(): void {
    this.http.get<any>('https://dummyjson.com/products').subscribe({
      next: (response) => {
        this.productDetails=response.products
        console.log(this.productDetails);
      },
      error:(err)=>{
        console.error(err);
      }
    });
  }
}
