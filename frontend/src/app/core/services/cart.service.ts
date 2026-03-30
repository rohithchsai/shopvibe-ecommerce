import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  get items(): CartItem[] { return this.cartSubject.value; }
  get count(): number { return this.items.reduce((sum, i) => sum + i.quantity, 0); }
  get total(): number { return this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0); }

  add(product: Product): void {
    const items = [...this.items];
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx > -1) items[idx].quantity++;
    else items.push({ product, quantity: 1 });
    this.cartSubject.next(items);
  }

  remove(productId: number): void {
    this.cartSubject.next(this.items.filter(i => i.product.id !== productId));
  }

  updateQty(productId: number, qty: number): void {
    if (qty <= 0) { this.remove(productId); return; }
    const items = this.items.map(i => i.product.id === productId ? { ...i, quantity: qty } : i);
    this.cartSubject.next(items);
  }

  clear(): void { this.cartSubject.next([]); }
}
