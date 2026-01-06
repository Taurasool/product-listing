import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  constructor(private cartService: CartService) {}

  products = [
    {
      id: 101,
      name: 'Men Cotton Vest',
      price: 499,
      category: 'Clothing-Innerwear',
      description: 'Comfortable cotton innerwear',
      image: 'https://hosturl.info/TOV1Rr'
    },
    {
      id: 102,
      name: 'Women Thermal Wear',
      price: 599,
      category: 'Clothing-Innerwear',
      description: 'Soft and breathable fabric',
      image: 'https://hosturl.info/8RWgvg'
    },
    {
      id: 103,
      name: 'Kids Cotton Vest',
      price: 299,
      category: 'Clothing-Innerwear',
      description: 'Skin-friendly innerwear for kids',
      image: 'https://hosturl.info/B8wC74'
    },
    {
      id: 104,
      name: 'Sports Active Wear',
      price: 699,
      category: 'Clothing-Innerwear',
      description: 'Perfect for workouts and sports',
      image: 'https://hosturl.info/BUjlS8'
    },
    {
      id: 105,
      name: 'Winter Thermal Set',
      price: 899,
      category: 'Clothing-Innerwear',
      description: 'Warm thermal innerwear',
      image: 'https://hosturl.info/JwZpmJ'
    },
    {
      id: 106,
      name: 'Premium Cotton Vest',
      price: 999,
      category: 'Clothing-Innerwear',
      description: 'Premium quality innerwear',
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990'
    }
  ];

  originalProducts = [...this.products];
  onSortChange(event: any) {
    const value = event.target.value;

    if (value === 'low') {
      this.products = [...this.products].sort(
        (a, b) => a.price - b.price
      );
    } 
    else if (value === 'high') {
      this.products = [...this.products].sort(
        (a, b) => b.price - a.price
      );
    } 
    else {
      this.products = [...this.originalProducts];
    }
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(product.name + ' added to cart');
  }
}
