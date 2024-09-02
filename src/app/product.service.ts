import { Injectable } from '@angular/core';
import { Product, products } from './model';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  items: Product[] = products;
  addToProduct(product: Product) {
    this.items.push(product);
  }

  getItems() {
    return this.items;
  }

  clearCart() {
    this.items = [];
    return this.items;
  }
  constructor() { }
}
