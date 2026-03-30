import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../core/models/models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-header">
      <h1>Our Products</h1>
      <p>Discover our curated collection of premium products</p>
    </div>
    <div class="products-page">
      <aside class="sidebar">
        <div class="filter-section">
          <h4>Categories</h4>
          <div class="filter-item" [class.active]="!selectedCategory" (click)="filterByCategory(null)">
            All Products <span class="count">{{allProducts.length}}</span>
          </div>
          <div *ngFor="let cat of categories" class="filter-item" [class.active]="selectedCategory === cat.id" (click)="filterByCategory(cat.id)">
            {{cat.name}}
          </div>
        </div>
        <div class="filter-section">
          <h4>Price Range</h4>
          <div class="price-inputs">
            <input type="number" [(ngModel)]="minPrice" placeholder="Min ₹" (change)="applyFilters()" />
            <span>to</span>
            <input type="number" [(ngModel)]="maxPrice" placeholder="Max ₹" (change)="applyFilters()" />
          </div>
        </div>
        <div class="filter-section">
          <h4>Availability</h4>
          <label class="check-label"><input type="checkbox" [(ngModel)]="inStockOnly" (change)="applyFilters()" /> In Stock Only</label>
        </div>
        <button class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" (click)="clearFilters()">Clear Filters</button>
      </aside>
      <main class="products-main">
        <div class="toolbar">
          <span class="results-count">{{filtered.length}} products found</span>
          <select [(ngModel)]="sortBy" (change)="applyFilters()">
            <option value="">Sort By</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
        <div class="loading-wrap" *ngIf="loading"><div class="spinner"></div></div>
        <div class="grid-3" *ngIf="!loading">
          <div *ngFor="let p of filtered" class="card product-card" [routerLink]="['/products', p.id]">
            <div class="img-wrap">
              <img [src]="p.imageUrl || 'https://via.placeholder.com/400x220'" [alt]="p.name" />
              <span class="featured-badge" *ngIf="p.featured">⭐</span>
            </div>
            <div class="info">
              <span class="category-tag">{{p.category?.name}}</span>
              <h3>{{p.name}}</h3>
              <p class="desc">{{p.description | slice:0:70}}{{p.description && p.description.length > 70 ? '...' : ''}}</p>
              <div class="price-row">
                <span class="price">₹{{p.price | number:'1.0-0'}}</span>
                <span class="stock-tag" [class.out]="p.stockQuantity === 0">
                  {{p.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}}
                </span>
              </div>
            </div>
            <div class="actions">
              <button class="btn btn-primary" style="width:100%" (click)="addToCart($event, p)" [disabled]="p.stockQuantity === 0">
                {{p.stockQuantity > 0 ? '🛒 Add to Cart' : 'Out of Stock'}}
              </button>
            </div>
          </div>
        </div>
        <div *ngIf="!loading && filtered.length === 0" class="empty">
          <p>No products found matching your criteria.</p>
          <button class="btn btn-outline btn-sm" (click)="clearFilters()">Clear Filters</button>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .products-page { display: grid; grid-template-columns: 260px 1fr; gap: 32px; max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
    .sidebar { position: sticky; top: 90px; height: fit-content; }
    .filter-section { background: white; border-radius: 12px; padding: 20px; margin-bottom: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
    .filter-section h4 { font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #999; margin-bottom: 14px; }
    .filter-item { padding: 10px 12px; border-radius: 8px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-size: 14px; transition: all 0.15s; margin-bottom: 4px; }
    .filter-item:hover { background: #f5f5f5; }
    .filter-item.active { background: #1a1a2e; color: white; }
    .count { background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 10px; font-size: 11px; }
    .filter-item:not(.active) .count { background: #f0f0f0; color: #666; }
    .price-inputs { display: flex; align-items: center; gap: 8px; }
    .price-inputs input { padding: 8px 12px; font-size: 13px; }
    .price-inputs span { color: #666; font-size: 13px; white-space: nowrap; }
    .check-label { display: flex; align-items: center; gap: 8px; font-size: 14px; cursor: pointer; }
    .check-label input { width: auto; }
    .toolbar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
    .results-count { color: #666; font-size: 14px; }
    .toolbar select { width: auto; padding: 8px 12px; font-size: 14px; }
    .img-wrap { position: relative; }
    .img-wrap img { width: 100%; height: 200px; object-fit: cover; }
    .featured-badge { position: absolute; top: 10px; right: 10px; background: #f5a623; color: white; padding: 4px 10px; border-radius: 16px; font-size: 12px; }
    .info { padding: 16px 20px 8px; }
    .category-tag { font-size: 11px; color: #e94560; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    .info h3 { font-size: 1rem; font-weight: 600; margin: 6px 0 8px; font-family: 'DM Sans', sans-serif; }
    .desc { font-size: 13px; color: #777; line-height: 1.5; margin-bottom: 12px; }
    .price-row { display: flex; align-items: center; justify-content: space-between; }
    .price { font-size: 1.2rem; font-weight: 700; color: #e94560; }
    .stock-tag { font-size: 11px; font-weight: 600; color: #2e7d32; }
    .stock-tag.out { color: #c62828; }
    .actions { padding: 0 20px 20px; }
    .empty { text-align: center; padding: 80px; color: #666; }
    @media (max-width: 768px) { .products-page { grid-template-columns: 1fr; } .sidebar { position: static; } }
  `]
})
export class ProductsComponent implements OnInit {
  categories: Category[] = [];
  allProducts: Product[] = [];
  filtered: Product[] = [];
  selectedCategory: number | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;
  inStockOnly = false;
  sortBy = '';
  loading = true;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.categoryService.getAll().subscribe(r => this.categories = r.data || []);
    this.productService.getAll().subscribe(r => {
      this.allProducts = r.data || [];
      this.route.queryParams.subscribe(params => {
        if (params['q']) {
          this.productService.search(params['q']).subscribe(sr => { this.allProducts = sr.data || []; this.applyFilters(); this.loading = false; });
        } else if (params['category']) {
          this.selectedCategory = +params['category'];
          this.applyFilters(); this.loading = false;
        } else {
          this.applyFilters(); this.loading = false;
        }
      });
    });
  }

  filterByCategory(id: number | null) { this.selectedCategory = id; this.applyFilters(); }

  applyFilters() {
    let result = [...this.allProducts];
    if (this.selectedCategory) result = result.filter(p => p.category?.id === this.selectedCategory);
    if (this.minPrice) result = result.filter(p => p.price >= this.minPrice!);
    if (this.maxPrice) result = result.filter(p => p.price <= this.maxPrice!);
    if (this.inStockOnly) result = result.filter(p => p.stockQuantity > 0);
    if (this.sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (this.sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (this.sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    this.filtered = result;
  }

  clearFilters() { this.selectedCategory = null; this.minPrice = null; this.maxPrice = null; this.inStockOnly = false; this.sortBy = ''; this.applyFilters(); }

  addToCart(e: Event, product: Product) { e.stopPropagation(); this.cartService.add(product); }
}
