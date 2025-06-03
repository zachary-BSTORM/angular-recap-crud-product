import { Component } from '@angular/core';
import { ProductService } from '../../../../Services/product/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../../Models/Product/Product.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [
    NgIf
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

  id : number = 0;
  product : Product | undefined;

  constructor(
    private productService: ProductService,
    private route : ActivatedRoute,
    private router : Router
  ) {
    this.id = +this.route.snapshot.params['id'];
    this.getProductById();
  }
  // private service = inject(ProductService)
  getProductById() {
    this.productService.getProductById(this.id).subscribe({
      next: (product: Product) => {
        this.product = product;
      },
      error: (err) => {
        console.error('Error fetching product:', err);
      }
    })
  }

  update(id : number){
    this.router.navigate(['/product-update', id]);
  }
}
