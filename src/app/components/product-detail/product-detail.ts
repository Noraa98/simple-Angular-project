import { Component, EventEmitter, Output, Input } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetailComponent {
  @Input() product!: IProduct;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
