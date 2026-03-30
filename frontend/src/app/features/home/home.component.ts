import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Category } from '../../core/models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Carousel -->
    <section class="hero">
      <div class="carousel">
        <div class="slide" [style.transform]="'translateX(-' + (currentSlide * 100) + '%)'">
          <div class="hero-slide slide-1">
            <div class="hero-content">
              <span class="hero-tag">New Arrivals 2024</span>
              <h1>Discover Premium<br><em>Electronics</em></h1>
              <p>Cutting-edge technology meets elegant design. Shop the latest gadgets at unbeatable prices.</p>
              <div class="hero-btns">
                <a routerLink="/products" class="btn btn-primary">Shop Now</a>
                <a routerLink="/products" class="btn btn-ghost">View All →</a>
              </div>
            </div>
            <div class="hero-img"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600" alt="Electronics"></div>
          </div>
        </div>
      </div>
      <div class="slide-panels">
        <div class="hero-slide slide-2" *ngIf="currentSlide === 1">
          <div class="hero-content">
            <span class="hero-tag">Spring Collection</span>
            <h1>Style That<br><em>Speaks</em></h1>
            <p>Express yourself with our curated fashion collection. Premium quality, timeless designs.</p>
            <div class="hero-btns">
              <a routerLink="/products" class="btn btn-primary">Shop Fashion</a>
              <a routerLink="/products" class="btn btn-ghost">Browse All →</a>
            </div>
          </div>
          <div class="hero-img"><img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600" alt="Fashion"></div>
        </div>
        <div class="hero-slide slide-3" *ngIf="currentSlide === 2">
          <div class="hero-content">
            <span class="hero-tag">Home & Living</span>
            <h1>Transform Your<br><em>Space</em></h1>
            <p>Beautiful furniture and decor to make every room feel like home.</p>
            <div class="hero-btns">
              <a routerLink="/products" class="btn btn-primary">Shop Home</a>
              <a routerLink="/products" class="btn btn-ghost">Explore →</a>
            </div>
          </div>
          <div class="hero-img"><img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" alt="Home"></div>
        </div>
      </div>
      <div class="carousel-nav">
        <button *ngFor="let s of [0,1,2]" [class.active]="currentSlide === s" (click)="currentSlide = s"></button>
      </div>
      <button class="arrow prev" (click)="prevSlide()">‹</button>
      <button class="arrow next" (click)="nextSlide()">›</button>
    </section>

    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="stat"><span class="stat-num">10K+</span><span>Products</span></div>
      <div class="stat"><span class="stat-num">50K+</span><span>Happy Customers</span></div>
      <div class="stat"><span class="stat-num">Free</span><span>Shipping over ₹999</span></div>
      <div class="stat"><span class="stat-num">24/7</span><span>Customer Support</span></div>
    </div>

    <!-- Categories -->
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>Shop by Category</h2>
          <p>Explore our wide range of product categories</p>
        </div>
        <div class="grid-5" *ngIf="categories.length > 0">
          <a *ngFor="let cat of categories" [routerLink]="['/products']" [queryParams]="{category: cat.id}" class="cat-card">
            <div class="cat-img">
              <img [src]="cat.imageUrl || 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400'" [alt]="cat.name" />
              <div class="cat-overlay"></div>
            </div>
            <div class="cat-info">
              <h3>{{cat.name}}</h3>
            </div>
          </a>
        </div>
        <div class="loading-wrap" *ngIf="categories.length === 0"><div class="spinner"></div></div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section" style="background: #f0ede8;">
      <div class="container">
        <div class="section-title">
          <h2>Featured Products</h2>
          <p>Hand-picked premium selections just for you</p>
        </div>
        <div class="grid-4" *ngIf="featured.length > 0">
          <div *ngFor="let p of featured" class="card product-card" [routerLink]="['/products', p.id]">
            <div class="img-wrap">
              <img [src]="p.imageUrl || 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400'" [alt]="p.name" />
              <span class="featured-badge">⭐ Featured</span>
            </div>
            <div class="info">
              <span class="category-tag">{{p.category?.name}}</span>
              <h3>{{p.name}}</h3>
              <div class="price-row">
                <span class="price">₹{{p.price | number:'1.0-0'}}</span>
                <div class="rating">⭐ {{p.rating || 4.5}}</div>
              </div>
            </div>
            <div class="actions">
              <button class="btn btn-primary" style="width:100%" (click)="addToCart($event, p)">Add to Cart</button>
            </div>
          </div>
        </div>
        <div class="loading-wrap" *ngIf="featured.length === 0 && !loadingFeatured"><p>No featured products</p></div>
        <div class="loading-wrap" *ngIf="loadingFeatured"><div class="spinner"></div></div>
        <div style="text-align:center; margin-top: 40px">
          <a routerLink="/products" class="btn btn-dark">View All Products</a>
        </div>
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="promo-banner">
      <div class="promo-content">
        <h2>Get 20% Off Your First Order</h2>
        <p>Sign up today and unlock exclusive member-only deals</p>
        <a routerLink="/auth/register" class="btn btn-primary">Join Now</a>
      </div>
    </section>

    <!-- All Products -->
    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>Latest Products</h2>
          <p>Fresh arrivals from our curated collection</p>
        </div>
        <div class="grid-4" *ngIf="products.length > 0">
          <div *ngFor="let p of products.slice(0, 8)" class="card product-card" [routerLink]="['/products', p.id]">
            <img [src]="p.imageUrl || 'https://via.placeholder.com/400x220'" [alt]="p.name" style="width:100%;height:200px;object-fit:cover" />
            <div class="info">
              <span class="category-tag">{{p.category?.name}}</span>
              <h3>{{p.name}}</h3>
              <div class="price-row">
                <span class="price">₹{{p.price | number:'1.0-0'}}</span>
                <span class="stock" [class.low]="p.stockQuantity < 10">
                  {{p.stockQuantity > 0 ? (p.stockQuantity < 10 ? 'Low Stock' : 'In Stock') : 'Out of Stock'}}
                </span>
              </div>
            </div>
            <div class="actions">
              <button class="btn btn-outline" style="width:100%" (click)="addToCart($event, p)" [disabled]="p.stockQuantity === 0">
                {{p.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero { position: relative; height: 580px; overflow: hidden; background: #1a1a2e; }
    .hero-slide { display: flex; align-items: center; justify-content: space-between; height: 580px; padding: 0 80px; }
    .slide-1 { background: linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%); }
    .slide-2 { background: linear-gradient(135deg, #2d1b69 0%, #11093a 100%); position: absolute; inset: 0; }
    .slide-3 { background: linear-gradient(135deg, #1b4332 0%, #081c15 100%); position: absolute; inset: 0; }
    .slide-panels { position: absolute; inset: 0; }
    .hero-content { color: white; max-width: 500px; }
    .hero-tag { background: #e94560; color: white; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    .hero-content h1 { font-size: 3.2rem; margin: 20px 0 16px; line-height: 1.15; }
    .hero-content em { color: #f5a623; font-style: normal; }
    .hero-content p { color: rgba(255,255,255,0.7); font-size: 1.05rem; line-height: 1.7; margin-bottom: 32px; }
    .hero-btns { display: flex; gap: 16px; align-items: center; }
    .btn-ghost { color: white; background: transparent; border: 2px solid rgba(255,255,255,0.4); }
    .btn-ghost:hover { border-color: white; background: rgba(255,255,255,0.1); }
    .hero-img img { width: 420px; height: 380px; object-fit: cover; border-radius: 20px; box-shadow: 0 24px 80px rgba(0,0,0,0.4); }
    .carousel-nav { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; }
    .carousel-nav button { width: 10px; height: 10px; border-radius: 50%; border: none; background: rgba(255,255,255,0.4); cursor: pointer; transition: all 0.2s; }
    .carousel-nav button.active { background: #e94560; width: 28px; border-radius: 5px; }
    .arrow { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.15); border: none; color: white; width: 48px; height: 48px; border-radius: 50%; font-size: 24px; cursor: pointer; transition: background 0.2s; }
    .arrow:hover { background: rgba(255,255,255,0.3); }
    .prev { left: 24px; } .next { right: 24px; }

    .stats-bar { background: #e94560; display: flex; justify-content: center; gap: 0; }
    .stat { display: flex; flex-direction: column; align-items: center; padding: 20px 60px; color: white; border-right: 1px solid rgba(255,255,255,0.2); }
    .stat:last-child { border-right: none; }
    .stat-num { font-family: 'Playfair Display', serif; font-size: 1.6rem; font-weight: 700; }
    .stat span:last-child { font-size: 13px; opacity: 0.85; }

    .grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; }
    .cat-card { position: relative; border-radius: 16px; overflow: hidden; cursor: pointer; aspect-ratio: 0.8; display: flex; flex-direction: column; }
    .cat-img { position: relative; flex: 1; }
    .cat-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
    .cat-card:hover .cat-img img { transform: scale(1.06); }
    .cat-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%); }
    .cat-info { position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 16px; }
    .cat-info h3 { color: white; font-family: 'Playfair Display', serif; font-size: 1.1rem; }

    .img-wrap { position: relative; }
    .img-wrap img { width: 100%; height: 220px; object-fit: cover; }
    .featured-badge { position: absolute; top: 12px; left: 12px; background: #f5a623; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .info { padding: 16px 20px 12px; }
    .category-tag { font-size: 11px; color: #e94560; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    .info h3 { font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 1rem; margin: 6px 0 10px; }
    .price-row { display: flex; align-items: center; justify-content: space-between; }
    .price { font-size: 1.2rem; font-weight: 700; color: #e94560; }
    .rating { color: #f5a623; font-size: 13px; }
    .stock { font-size: 12px; color: #2e7d32; font-weight: 500; }
    .stock.low { color: #f57f17; }
    .actions { padding: 0 20px 20px; }

    .promo-banner { background: linear-gradient(135deg, #e94560 0%, #c73550 100%); padding: 80px 32px; text-align: center; color: white; }
    .promo-banner h2 { font-size: 2.4rem; margin-bottom: 12px; }
    .promo-banner p { font-size: 1.1rem; opacity: 0.9; margin-bottom: 32px; }
    .promo-banner .btn-primary { background: white; color: #e94560; font-weight: 700; }
    .promo-banner .btn-primary:hover { background: #f5f5f5; }

    @media (max-width: 768px) {
      .hero-slide { flex-direction: column; padding: 40px 24px; text-align: center; justify-content: center; }
      .hero-img { display: none; }
      .hero-content h1 { font-size: 2rem; }
      .stats-bar { flex-wrap: wrap; }
      .stat { padding: 16px 24px; }
      .grid-5 { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  featured: Product[] = [];
  products: Product[] = [];
  loadingFeatured = true;
  currentSlide = 0;
  private autoSlide: any;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.categoryService.getAll().subscribe(r => this.categories = r.data || []);
    this.productService.getFeatured().subscribe(r => { this.featured = r.data || []; this.loadingFeatured = false; });
    this.productService.getAll().subscribe(r => this.products = r.data || []);
    this.autoSlide = setInterval(() => this.nextSlide(), 4000);
  }

  ngOnDestroy() { clearInterval(this.autoSlide); }

  nextSlide() { this.currentSlide = (this.currentSlide + 1) % 3; }
  prevSlide() { this.currentSlide = (this.currentSlide + 2) % 3; }

  addToCart(e: Event, product: Product) {
    e.stopPropagation();
    this.cartService.add(product);
  }
}
