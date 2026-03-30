import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule],
  template: `
    <nav class="navbar">
      <div class="nav-inner">
        <a routerLink="/" class="logo">
          <span class="logo-icon">🛍</span>
          <span>ShopVibe</span>
        </a>
        <div class="nav-search">
          <input type="text" [(ngModel)]="searchQ" (keyup.enter)="search()" placeholder="Search products..." />
          <button (click)="search()">🔍</button>
        </div>
        <div class="nav-links">
          <a routerLink="/products" routerLinkActive="active">Shop</a>
          <a routerLink="/cart" class="cart-link">
            🛒 Cart
            <span class="cart-badge" *ngIf="cartCount > 0">{{cartCount}}</span>
          </a>
          <ng-container *ngIf="!auth.isLoggedIn">
            <a routerLink="/auth/login" class="btn btn-outline btn-sm">Login</a>
            <a routerLink="/auth/register" class="btn btn-primary btn-sm">Sign Up</a>
          </ng-container>
          <ng-container *ngIf="auth.isLoggedIn">
            <a routerLink="/admin" *ngIf="auth.isAdmin" class="admin-link">⚙ Admin</a>
            <div class="user-menu">
              <button class="user-btn">👤 {{auth.currentUser?.firstName || auth.currentUser?.username}}</button>
              <div class="dropdown">
                <button (click)="logout()" class="dropdown-item">Logout</button>
              </div>
            </div>
          </ng-container>
        </div>
        <button class="mobile-menu-btn" (click)="mobileOpen = !mobileOpen">☰</button>
      </div>
      <div class="mobile-menu" *ngIf="mobileOpen">
        <a routerLink="/products" (click)="mobileOpen=false">Shop</a>
        <a routerLink="/cart" (click)="mobileOpen=false">Cart ({{cartCount}})</a>
        <a routerLink="/admin" *ngIf="auth.isAdmin" (click)="mobileOpen=false">Admin Panel</a>
        <a routerLink="/auth/login" *ngIf="!auth.isLoggedIn" (click)="mobileOpen=false">Login</a>
        <a routerLink="/auth/register" *ngIf="!auth.isLoggedIn" (click)="mobileOpen=false">Register</a>
        <button *ngIf="auth.isLoggedIn" (click)="logout()">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { background: #1a1a2e; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 20px rgba(0,0,0,0.3); }
    .nav-inner { display: flex; align-items: center; gap: 24px; padding: 0 32px; height: 70px; max-width: 1400px; margin: 0 auto; }
    .logo { display: flex; align-items: center; gap: 10px; font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 700; color: white; }
    .logo-icon { font-size: 1.6rem; }
    .nav-search { flex: 1; display: flex; position: relative; max-width: 380px; }
    .nav-search input { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; border-radius: 50px; padding: 10px 48px 10px 18px; width: 100%; }
    .nav-search input::placeholder { color: rgba(255,255,255,0.5); }
    .nav-search input:focus { border-color: #e94560; background: rgba(255,255,255,0.15); }
    .nav-search button { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 16px; }
    .nav-links { display: flex; align-items: center; gap: 20px; margin-left: auto; }
    .nav-links a { color: rgba(255,255,255,0.85); font-size: 15px; font-weight: 500; transition: color 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: #e94560; }
    .cart-link { position: relative; }
    .cart-badge { position: absolute; top: -8px; right: -12px; background: #e94560; color: white; border-radius: 50%; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; }
    .admin-link { color: #f5a623 !important; font-weight: 600; }
    .user-menu { position: relative; }
    .user-btn { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: white; padding: 8px 16px; border-radius: 50px; cursor: pointer; font-size: 14px; }
    .user-menu:hover .dropdown { display: block; }
    .dropdown { display: none; position: absolute; right: 0; top: calc(100% + 8px); background: white; border-radius: 10px; box-shadow: 0 8px 32px rgba(0,0,0,0.15); min-width: 140px; overflow: hidden; }
    .dropdown-item { display: block; width: 100%; padding: 12px 20px; background: none; border: none; text-align: left; cursor: pointer; font-size: 14px; color: #333; transition: background 0.15s; }
    .dropdown-item:hover { background: #f5f5f5; }
    .mobile-menu-btn { display: none; background: none; border: none; color: white; font-size: 22px; cursor: pointer; }
    .mobile-menu { background: #16213e; padding: 20px 32px; display: flex; flex-direction: column; gap: 16px; }
    .mobile-menu a, .mobile-menu button { color: white; font-size: 16px; background: none; border: none; text-align: left; cursor: pointer; }
    @media (max-width: 768px) {
      .nav-search { display: none; }
      .nav-links { display: none; }
      .mobile-menu-btn { display: block; margin-left: auto; }
    }
  `]
})
export class NavbarComponent implements OnInit {
  searchQ = '';
  mobileOpen = false;
  cartCount = 0;

  constructor(public auth: AuthService, private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(() => this.cartCount = this.cartService.count);
  }

  search() {
    if (this.searchQ.trim()) {
      this.router.navigate(['/products'], { queryParams: { q: this.searchQ } });
      this.searchQ = '';
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
