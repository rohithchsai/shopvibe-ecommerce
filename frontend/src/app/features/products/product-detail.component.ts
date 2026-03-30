import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="loading-wrap" *ngIf="loading"><div class="spinner"></div></div>
    <div class="detail-page" *ngIf="!loading && product">
      <div class="breadcrumb">
        <a routerLink="/">Home</a> › <a routerLink="/products">Products</a> › {{product.name}}
      </div>
      <div class="detail-grid">
        <div class="product-gallery">
          <img [src]="product.imageUrl || 'https://via.placeholder.com/600x500'" [alt]="product.name" class="main-img" />
          <div class="gallery-thumbs">
            <img [src]="product.imageUrl || 'https://via.placeholder.com/600x500'" [alt]="product.name" class="thumb active" />
          </div>
        </div>
        <div class="product-info">
          <span class="category-chip">{{product.category?.name}}</span>
          <h1>{{product.name}}</h1>
          <div class="rating-row">
            <span class="stars">⭐⭐⭐⭐⭐</span>
            <span class="rating-count">{{product.rating || 4.5}} ({{product.reviewCount || 128}} reviews)</span>
          </div>
          <div class="price-section">
            <span class="main-price">₹{{product.price | number:'1.0-0'}}</span>
            <span class="discount-tag">20% OFF</span>
          </div>
          <p class="description">{{product.description}}</p>
          <div class="stock-info" [class.low-stock]="product.stockQuantity < 10">
            <span *ngIf="product.stockQuantity > 0">✅ In Stock ({{product.stockQuantity}} available)</span>
            <span *ngIf="product.stockQuantity === 0">❌ Out of Stock</span>
          </div>
          <div class="quantity-row">
            <label>Quantity:</label>
            <div class="qty-control">
              <button (click)="qty > 1 ? qty = qty - 1 : null">−</button>
              <span>{{qty}}</span>
              <button (click)="qty < product.stockQuantity ? qty = qty + 1 : null">+</button>
            </div>
          </div>
          <div class="action-btns">
            <button class="btn btn-primary" (click)="addToCart()" [disabled]="product.stockQuantity === 0">
              🛒 Add to Cart
            </button>
            <button class="btn btn-dark" (click)="buyNow()" [disabled]="product.stockQuantity === 0">
              ⚡ Buy Now
            </button>
          </div>
          <div class="product-meta">
            <div class="meta-item"><span>🚚</span><span>Free delivery on orders over ₹999</span></div>
            <div class="meta-item"><span>🔄</span><span>30-day return policy</span></div>
            <div class="meta-item"><span>🛡</span><span>1 year warranty</span></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .detail-page { max-width: 1100px; margin: 0 auto; padding: 32px 24px; }
    .breadcrumb { color: #999; font-size: 13px; margin-bottom: 32px; }
    .breadcrumb a { color: #e94560; }
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
    .product-gallery .main-img { width: 100%; height: 460px; object-fit: cover; border-radius: 16px; }
    .gallery-thumbs { display: flex; gap: 10px; margin-top: 16px; }
    .thumb { width: 80px; height: 80px; object-fit: cover; border-radius: 10px; cursor: pointer; border: 2px solid transparent; }
    .thumb.active { border-color: #e94560; }
    .category-chip { background: #fce4ec; color: #e94560; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
    .product-info h1 { font-size: 2rem; margin: 16px 0 12px; }
    .rating-row { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
    .stars { color: #f5a623; }
    .rating-count { color: #888; font-size: 14px; }
    .price-section { display: flex; align-items: center; gap: 16px; margin-bottom: 20px; }
    .main-price { font-size: 2.4rem; font-weight: 700; color: #e94560; font-family: 'Playfair Display', serif; }
    .discount-tag { background: #e8f5e9; color: #2e7d32; padding: 4px 12px; border-radius: 16px; font-size: 13px; font-weight: 600; }
    .description { color: #555; line-height: 1.8; margin-bottom: 20px; font-size: 15px; }
    .stock-info { margin-bottom: 20px; font-size: 14px; font-weight: 500; color: #2e7d32; }
    .stock-info.low-stock { color: #f57f17; }
    .quantity-row { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
    .quantity-row label { font-weight: 500; font-size: 14px; }
    .qty-control { display: flex; align-items: center; gap: 0; border: 2px solid #e8e4de; border-radius: 10px; overflow: hidden; }
    .qty-control button { padding: 10px 18px; background: #f8f7f4; border: none; cursor: pointer; font-size: 18px; font-weight: 300; }
    .qty-control span { padding: 10px 20px; font-weight: 600; min-width: 50px; text-align: center; }
    .action-btns { display: flex; gap: 14px; margin-bottom: 32px; }
    .action-btns .btn { flex: 1; justify-content: center; }
    .product-meta { border-top: 1px solid #e8e4de; padding-top: 24px; display: flex; flex-direction: column; gap: 12px; }
    .meta-item { display: flex; gap: 10px; align-items: center; font-size: 14px; color: #555; }
    @media (max-width: 768px) { .detail-grid { grid-template-columns: 1fr; gap: 32px; } }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  qty = 1;

  constructor(private productService: ProductService, private cartService: CartService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.productService.getById(id).subscribe({ next: r => { this.product = r.data; this.loading = false; }, error: () => { this.loading = false; } });
  }

  addToCart() { if (this.product) { for (let i = 0; i < this.qty; i++) this.cartService.add(this.product); } }
  buyNow() { this.addToCart(); this.router.navigate(['/cart']); }
}
