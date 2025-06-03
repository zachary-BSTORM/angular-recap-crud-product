import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AddProduct } from "../../Models/Product/AddProduct.model";
import { Product } from "../../Models/Product/Product.model";

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(
    private http: HttpClient
  ) {}

  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  addProduct(product: AddProduct) {
    return this.http.post<Product>(this.apiUrl, product);
  }

  getProductById(id: number) {
    return this.http.get<Product>(`${this.apiUrl}/${id.toString()}`);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.apiUrl}/${id.toString()}`);
  }

  update(product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${product.id.toString()}`, product);
  }
}
