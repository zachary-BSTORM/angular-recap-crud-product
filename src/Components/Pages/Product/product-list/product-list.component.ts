import { Component, signal } from '@angular/core';
import { Product } from '../../../../Models/Product/Product.model';
import { ProductService } from '../../../../Services/product/product.service';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../../../Services/user/user.service';

@Component({
  selector: 'app-product-list',
  imports: [
    NgFor,
    NgIf
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  listProducts : Product[] = []

  isAdmin = signal(false);

  constructor(
    private productService: ProductService,
    private router : Router,
    private userService : UserService
  ){
    this.getProducts();
    console.log(this.listProducts);
    this.isAdmin = this.userService.isAdmin;
  }

  getProducts(){
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.listProducts = products;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }
    })
  }

  details(id : number){
  this.router.navigate(['/product-details', id]);
  }

  add(){
    this.router.navigate(['/product-add']);
  }

}
