import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  constructor(public cartService: CartService) {}

  getTotalPrice(): number {
    return this.cartService.getCartItems()
      .reduce((total: number, item: any) => total + item.price, 0);
  }
getGST(): number {
  return Number((this.getTotalPrice() * 0.18).toFixed(2));
}
getGrandTotal(): number {
  return Number((this.getTotalPrice() + this.getGST()).toFixed(2));
}
}

