import { Component } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { ICategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CreditCardPipe } from '../../pipes/credit-card-pipe';
import { ProductDetailComponent } from '../product-detail/product-detail';
import { ProductCard } from '../../directives/product-card';

@Component({
  selector: 'app-products',
  imports: [
    FormsModule,
    CurrencyPipe,
    DatePipe,
    CreditCardPipe,
    ProductDetailComponent,
    ProductCard,
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  today: Date = new Date();

  // array of products
  ProductList: IProduct[] = [
    {
      id: 1,
      name: 'Laptop',
      quantity: 5,
      price: 15000,
      imgUrl: 'imges/labtop.jpg',
      cateogryID: 1,
    },
    { id: 2, name: 'Mobile', quantity: 2, price: 8000, imgUrl: 'imges/mobile.jpeg', cateogryID: 1 },
    {
      id: 3,
      name: 'Headphones',
      quantity: 1,
      price: 500,
      imgUrl: 'imges/headphone.jpeg',
      cateogryID: 2,
    },
    { id: 4, name: 'Mouse', quantity: 0, price: 200, imgUrl: 'imges/mouse.jpeg', cateogryID: 2 },
  ];

  categoryList: ICategory[] = [
    {
      id: 1,
      name: 'Electronics',
    },
    {
      id: 2,
      name: 'Accessories',
    },
  ];

  getCategoryName(id: number): string {
    const category = this.categoryList.find((c) => c.id === id);
    return category ? category.name : 'Unknown';
  }

  // Buy Button
  buyProduct(product: IProduct) {
    if (product.quantity >= 2) {
      product.quantity -= 2;
    } else {
      product.quantity = 0;
    }
  }

  // Show Details
  // showDetails(product: IProduct) {
  //   alert(`
  //     Product Details:
  //     Name: ${product.name}
  //     Price: ${product.price}
  //     Quantity: ${product.quantity}
  //   `);
  // }

  searchName: string = '';
  selectedCategory: number = 0;

  get filteredProducts(): IProduct[] {
    let products = this.ProductList;

    // Search
    if (this.searchName.trim() !== '') {
      products = products.filter((p) =>
        p.name.toLowerCase().includes(this.searchName.toLowerCase())
      );
    }

    // Category filter
    if (this.selectedCategory !== 0) {
      products = products.filter((p) => p.cateogryID === this.selectedCategory);
    }

    return products;
  }

  // Show Details ( use Child Component)
  selectedProduct?: IProduct;

  showDetails(product: IProduct) {
    this.selectedProduct = product;
  }

  closeDetails() {
    this.selectedProduct = undefined;
  }
}
