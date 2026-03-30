import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-header">
      <h1>Shopping Cart</h1>
      <p>{{items.length}} items in your cart</p>
    </div>
    <div class="cart-page" *ngIf="items.length > 0">
      <div class="cart-items">
        <div class="cart-item" *ngFor="let item of items">
          <img [src]="item.product.imageUrl" [alt]="item.product.name" />
          <div class="item-info">
            <span class="cat">{{item.product.category?.name}}</span>
            <h3>{{item.product.name}}</h3>
            <span class="unit-price">₹{{item.product.price | number:'1.0-0'}} each</span>
          </div>
          <div class="qty-control">
            <button (click)="updateQty(item, item.quantity - 1)">−</button>
            <span>{{item.quantity}}</span>
            <button (click)="updateQty(item, item.quantity + 1)">+</button>
          </div>
          <div class="item-total">₹{{(item.product.price * item.quantity) | number:'1.0-0'}}</div>
          <button class="remove-btn" (click)="remove(item.product.id!)">✕</button>
        </div>
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>₹{{cartService.total | number:'1.0-0'}}</span></div>
        <div class="summary-row"><span>Shipping</span><span>{{cartService.total > 999 ? 'FREE' : '₹99'}}</span></div>
        <div class="summary-row"><span>Tax (18%)</span><span>₹{{(cartService.total * 0.18) | number:'1.0-0'}}</span></div>
        <div class="summary-total">
          <span>Total</span>
          <span>₹{{(cartService.total + (cartService.total > 999 ? 0 : 99) + cartService.total * 0.18) | number:'1.0-0'}}</span>
        </div>
        <button class="btn btn-primary" style="width:100%; margin-bottom:12px">Proceed to Checkout</button>
        <a routerLink="/products" class="btn btn-outline" style="width:100%; text-align:center">Continue Shopping</a>
        <button class="btn-clear" (click)="cartService.clear()">Clear Cart</button>
      </div>
    </div>
    <div class="empty-cart" *ngIf="items.length === 0">
      <div class="empty-icon">🛒</div>
      <h2>Your cart is empty</h2>
      <p>Add some products to get started</p>
      <a routerLink="/products" class="btn btn-primary">Shop Now</a>
    </div>
  `,
  styles: [`
    .cart-page { max-width: 1100px; margin: 0 auto; padding: 40px 24px; display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: start; }
    .cart-item { display: flex; align-items: center; gap: 20px; background: white; border-radius: 12px; padding: 20px; margin-bottom: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .cart-item img { width: 90px; height: 90px; object-fit: cover; border-radius: 10px; }
    .item-info { flex: 1; }
    .cat { font-size: 11px; color: #e94560; text-transform: uppercase; font-weight: 600; letter-spacing: 1px; }
    .item-info h3 { font-size: 15px; font-weight: 600; margin: 4px 0 6px; }
    .unit-price { font-size: 13px; color: #888; }
    .qty-control { display: flex; align-items: center; gap: 0; border: 1px solid #e8e4de; border-radius: 8px; }
    .qty-control button { padding: 8px 14px; background: #f8f7f4; border: none; cursor: pointer; font-size: 16px; }
    .qty-control span { padding: 8px 16px; font-weight: 600; min-width: 40px; text-align: center; }
    .item-total { font-size: 1.1rem; font-weight: 700; color: #1a1a2e; min-width: 100px; text-align: right; }
    .remove-btn { background: none; border: none; color: #ccc; cursor: pointer; font-size: 16px; padding: 4px; transition: color 0.2s; }
    .remove-btn:hover { color: #e94560; }
    .cart-summary { background: white; border-radius: 16px; padding: 28px; box-shadow: 0 4px 24px rgba(0,0,0,0.08); position: sticky; top: 90px; }
    .cart-summary h3 { font-size: 1.2rem; margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #f0ede8; }
    .summary-row { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: #666; }
    .summary-total { display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 700; padding-top: 16px; border-top: 2px solid #f0ede8; margin: 16px 0 24px; }
    .btn-clear { display: block; width: 100%; background: none; border: none; color: #999; font-size: 13px; cursor: pointer; margin-top: 12px; text-align: center; }
    .btn-clear:hover { color: #e94560; }
    .empty-cart { text-align: center; padding: 120px 24px; }
    .empty-icon { font-size: 80px; margin-bottom: 24px; }
    .empty-cart h2 { font-size: 1.8rem; margin-bottom: 12px; }
    .empty-cart p { color: #888; margin-bottom: 32px; }
    @media (max-width: 768px) { .cart-page { grid-template-columns: 1fr; } }
  `]
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  constructor(public cartService: CartService) {}
  ngOnInit() { this.cartService.cart$.subscribe(items => this.items = items); }
  updateQty(item: CartItem, qty: number) { this.cartService.updateQty(item.product.id!, qty); }
  remove(id: number) { this.cartService.remove(id); }
}
