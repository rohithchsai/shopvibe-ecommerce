import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-page">
      <div class="admin-header">
        <h1>⚙ Admin Dashboard</h1>
        <p>Manage your e-commerce store</p>
      </div>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">📦</div>
          <div class="stat-info">
            <span class="stat-value">{{productCount}}</span>
            <span class="stat-label">Total Products</span>
          </div>
          <a routerLink="/admin/products" class="stat-link">Manage →</a>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🗂</div>
          <div class="stat-info">
            <span class="stat-value">{{categoryCount}}</span>
            <span class="stat-label">Categories</span>
          </div>
          <a routerLink="/admin/categories" class="stat-link">Manage →</a>
        </div>
        <div class="stat-card">
          <div class="stat-icon">👥</div>
          <div class="stat-info">
            <span class="stat-value">{{userCount}}</span>
            <span class="stat-label">Registered Users</span>
          </div>
          <a routerLink="/admin/users" class="stat-link">Manage →</a>
        </div>
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-info">
            <span class="stat-value">₹0</span>
            <span class="stat-label">Total Revenue</span>
          </div>
          <span class="stat-link">View →</span>
        </div>
      </div>
      <div class="admin-nav-cards">
        <a routerLink="/admin/products" class="nav-card">
          <div class="nav-card-icon">📦</div>
          <h3>Products</h3>
          <p>Add, edit, or remove products from your catalog</p>
        </a>
        <a routerLink="/admin/categories" class="nav-card">
          <div class="nav-card-icon">🗂</div>
          <h3>Categories</h3>
          <p>Manage product categories and organization</p>
        </a>
        <a routerLink="/admin/users" class="nav-card">
          <div class="nav-card-icon">👥</div>
          <h3>Users</h3>
          <p>View and manage registered customers</p>
        </a>
        <a routerLink="/" class="nav-card">
          <div class="nav-card-icon">🛍</div>
          <h3>View Store</h3>
          <p>See the live customer-facing storefront</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .admin-page { max-width: 1100px; margin: 0 auto; padding: 40px 24px; }
    .admin-header { margin-bottom: 40px; }
    .admin-header h1 { font-size: 2rem; margin-bottom: 8px; }
    .admin-header p { color: #888; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 40px; }
    .stat-card { background: white; border-radius: 16px; padding: 24px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 2px 16px rgba(0,0,0,0.07); border-top: 4px solid #e94560; }
    .stat-icon { font-size: 2rem; }
    .stat-value { font-size: 2rem; font-weight: 700; font-family: 'Playfair Display', serif; display: block; }
    .stat-label { font-size: 13px; color: #888; }
    .stat-link { color: #e94560; font-size: 13px; font-weight: 600; cursor: pointer; }
    .admin-nav-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .nav-card { background: white; border-radius: 16px; padding: 28px; text-align: center; box-shadow: 0 2px 16px rgba(0,0,0,0.07); transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
    .nav-card:hover { transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.12); }
    .nav-card-icon { font-size: 2.4rem; margin-bottom: 16px; }
    .nav-card h3 { font-size: 1.1rem; margin-bottom: 8px; }
    .nav-card p { font-size: 13px; color: #888; line-height: 1.5; }
    @media (max-width: 768px) { .stats-grid, .admin-nav-cards { grid-template-columns: repeat(2, 1fr); } }
  `]
})
export class AdminDashboardComponent implements OnInit {
  productCount = 0; categoryCount = 0; userCount = 0;
  constructor(private productService: ProductService, private categoryService: CategoryService, private userService: UserService) {}
  ngOnInit() {
    this.productService.getAllAdmin().subscribe(r => this.productCount = r.data?.length || 0);
    this.categoryService.getAllAdmin().subscribe(r => this.categoryCount = r.data?.length || 0);
    this.userService.getAll().subscribe(r => this.userCount = r.data?.length || 0);
  }
}
