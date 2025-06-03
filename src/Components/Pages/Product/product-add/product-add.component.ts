import { Component } from '@angular/core';
import { AddProduct } from '../../../../Models/Product/AddProduct.model';
import { ProductService } from '../../../../Services/product/product.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-add',
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {

  product : AddProduct = {
    name: '',
    description: '',
    price: 0,
    imageUrl: ''
  } 

  constructor(
    private productService : ProductService,
    private router : Router
  ){}

add() {
  this.productService.addProduct(this.product).subscribe({
    next: (response) => {
      console.log('Produit ajouté avec succès:', response);
      this.router.navigate(['/product-list']);
    },
    error: (error) => {
      console.error('Erreur lors de l\'ajout du produit:', error);
    }
  });
}

}
