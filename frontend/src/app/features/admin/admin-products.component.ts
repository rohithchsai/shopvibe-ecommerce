import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { Product, Category } from '../../core/models/models';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="admin-page">
      <div class="page-top">
        <div>
          <h1>📦 Products Management</h1>
          <p>{{products.length}} total products</p>
        </div>
        <div style="display:flex;gap:12px">
          <a routerLink="/admin" class="btn btn-outline btn-sm">← Dashboard</a>
          <button class="btn btn-primary" (click)="openModal()">+ Add Product</button>
        </div>
      </div>
      <div class="alert alert-success" *ngIf="msg">{{msg}}</div>
      <div class="alert alert-error" *ngIf="err">{{err}}</div>
      <div class="card" style="overflow:auto">
        <table class="table">
          <thead><tr>
            <th>Image</th><th>Name</th><th>Category</th><th>Price</th>
            <th>Stock</th><th>Featured</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            <tr *ngFor="let p of products">
              <td><img [src]="p.imageUrl || 'https://via.placeholder.com/48'" [alt]="p.name" /></td>
              <td><strong>{{p.name}}</strong></td>
              <td>{{p.category?.name}}</td>
              <td>₹{{p.price | number:'1.0-0'}}</td>
              <td [class.text-danger]="p.stockQuantity < 5">{{p.stockQuantity}}</td>
              <td>{{p.featured ? '⭐' : '—'}}</td>
              <td><span class="badge" [class.badge-success]="p.active" [class.badge-danger]="!p.active">{{p.active ? 'Active' : 'Inactive'}}</span></td>
              <td>
                <button class="btn btn-outline btn-sm" style="margin-right:6px" (click)="editProduct(p)">Edit</button>
                <button class="btn btn-danger btn-sm" (click)="deleteProduct(p.id!)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{editMode ? 'Edit Product' : 'Add Product'}}</h3>
          <button class="close-btn" (click)="closeModal()">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Name *</label>
            <input [(ngModel)]="form.name" placeholder="Product name" />
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea [(ngModel)]="form.description" rows="3" placeholder="Product description" style="resize:vertical"></textarea>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label>Price (₹) *</label>
              <input type="number" [(ngModel)]="form.price" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label>Stock Quantity *</label>
              <input type="number" [(ngModel)]="form.stockQuantity" placeholder="0" />
            </div>
          </div>
          <div class="form-group">
            <label>Category *</label>
            <select [(ngModel)]="form.categoryId">
              <option value="">Select category</option>
              <option *ngFor="let c of categories" [value]="c.id">{{c.name}}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Image URL</label>
            <input [(ngModel)]="form.imageUrl" placeholder="https://..." />
          </div>
          <div style="display:flex;gap:20px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" [(ngModel)]="form.featured" style="width:auto" /> Featured
            </label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" [(ngModel)]="form.active" style="width:auto" /> Active
            </label>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline" (click)="closeModal()">Cancel</button>
          <button class="btn btn-primary" (click)="saveProduct()" [disabled]="saving">
            {{saving ? 'Saving...' : (editMode ? 'Update' : 'Create')}}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-page { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
    .page-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
    .page-top h1 { font-size: 1.8rem; margin-bottom: 4px; }
    .page-top p { color: #888; font-size: 14px; }
    .text-danger { color: #e94560; font-weight: 600; }
  `]
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  showModal = false;
  editMode = false;
  editId: number | null = null;
  saving = false;
  msg = ''; err = '';
  form: any = { name: '', description: '', price: null, stockQuantity: 0, categoryId: '', imageUrl: '', featured: false, active: true };

  constructor(private productService: ProductService, private categoryService: CategoryService) {}

  ngOnInit() {
    this.loadProducts();
    this.categoryService.getAllAdmin().subscribe(r => this.categories = r.data || []);
  }

  loadProducts() { this.productService.getAllAdmin().subscribe(r => this.products = r.data || []); }

  openModal() { this.editMode = false; this.editId = null; this.resetForm(); this.showModal = true; }
  closeModal() { this.showModal = false; this.resetForm(); }
  resetForm() { this.form = { name: '', description: '', price: null, stockQuantity: 0, categoryId: '', imageUrl: '', featured: false, active: true }; }

  editProduct(p: Product) {
    this.editMode = true; this.editId = p.id!;
    this.form = { name: p.name, description: p.description, price: p.price, stockQuantity: p.stockQuantity, categoryId: p.category?.id, imageUrl: p.imageUrl, featured: p.featured, active: p.active };
    this.showModal = true;
  }

  saveProduct() {
    if (!this.form.name || !this.form.price || !this.form.categoryId) { this.err = 'Please fill all required fields'; return; }
    this.saving = true; this.msg = ''; this.err = '';
    const obs = this.editMode ? this.productService.update(this.editId!, this.form) : this.productService.create(this.form);
    obs.subscribe({
      next: (r) => { this.msg = r.message; this.loadProducts(); this.closeModal(); this.saving = false; setTimeout(() => this.msg = '', 3000); },
      error: (e) => { this.err = e.error?.message || 'Error saving product'; this.saving = false; }
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Delete this product?')) return;
    this.productService.delete(id).subscribe({ next: () => { this.loadProducts(); this.msg = 'Product deleted'; setTimeout(() => this.msg = '', 3000); }, error: (e) => this.err = e.error?.message || 'Error' });
  }
}
