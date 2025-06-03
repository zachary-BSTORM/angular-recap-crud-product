import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../../Services/product/product.service';
import { Product } from '../../../../Models/Product/Product.model';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-product-update',
  imports: [
    FormsModule,
    NgIf
  ],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css'
})
export class ProductUpdateComponent {

  id : number = 0;
  product : Product | undefined;
  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ){
    this.id = +this.route.snapshot.params['id'];
    this.getProduct();
    console.log(this.product);
  }

  getProduct(){
    this.productService.getProductById(this.id).subscribe({
      next: (product: Product) => {
        this.product = product;
      },
      error: (err) => {
        console.error('Error fetching product:', err);
      }
    })
  }

update(){
  if(this.product){
    this.productService.update(this.product).subscribe({
      next: () => {
        console.log('Produit mis à jour !');
        this.router.navigate(['/product-list']);
      },
      error: (err) => console.error('Erreur lors de la mise à jour du produit', err)
    });
  }
}

delete(id: number){
  this.productService.deleteProduct(id).subscribe({
    next: () => {
      console.log('Produit supprimé !');
      this.router.navigate(['/product-list']);
    },
    error: (err) => console.error('Erreur lors de la suppression du produit', err)
  });
}

}
