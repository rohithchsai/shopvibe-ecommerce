import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-main">
        <div class="footer-brand">
          <div class="logo">🛍 ShopVibe</div>
          <p>Your premium destination for curated products. Shop with confidence, style, and joy.</p>
          <div class="socials">
            <span>📘</span><span>📸</span><span>🐦</span><span>▶️</span>
          </div>
        </div>
        <div class="footer-links">
          <h4>Shop</h4>
          <a routerLink="/products">All Products</a>
          <a routerLink="/products?featured=true">Featured</a>
          <a routerLink="/products">New Arrivals</a>
          <a routerLink="/products">Sale</a>
        </div>
        <div class="footer-links">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Track Order</a>
          <a href="#">Returns</a>
          <a href="#">Contact Us</a>
        </div>
        <div class="footer-links">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 ShopVibe. All rights reserved.</p>
        <div class="payment-icons">💳 🔒 ✅</div>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: #1a1a2e; color: rgba(255,255,255,0.8); margin-top: 80px; }
    .footer-main { max-width: 1200px; margin: 0 auto; padding: 64px 32px 40px; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; }
    .logo { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: white; margin-bottom: 16px; }
    .footer-brand p { font-size: 14px; line-height: 1.7; color: rgba(255,255,255,0.6); max-width: 280px; }
    .socials { display: flex; gap: 12px; margin-top: 20px; font-size: 20px; cursor: pointer; }
    .footer-links h4 { color: white; font-family: 'Playfair Display', serif; margin-bottom: 16px; font-size: 1rem; }
    .footer-links a { display: block; color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 10px; transition: color 0.2s; }
    .footer-links a:hover { color: #e94560; }
    .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding: 20px 32px; max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; }
    .footer-bottom p { font-size: 13px; color: rgba(255,255,255,0.5); }
    .payment-icons { font-size: 18px; display: flex; gap: 8px; }
    @media (max-width: 768px) { .footer-main { grid-template-columns: 1fr 1fr; } }
  `]
})
export class FooterComponent {}
