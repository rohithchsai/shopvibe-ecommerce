import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../core/models/models';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="admin-page">
      <div class="page-top">
        <div><h1>🗂 Categories Management</h1><p>{{categories.length}} total categories</p></div>
        <div style="display:flex;gap:12px">
          <a routerLink="/admin" class="btn btn-outline btn-sm">← Dashboard</a>
          <button class="btn btn-primary" (click)="openModal()">+ Add Category</button>
        </div>
      </div>
      <div class="alert alert-success" *ngIf="msg">{{msg}}</div>
      <div class="alert alert-error" *ngIf="err">{{err}}</div>
      <div class="cat-grid">
        <div class="cat-card" *ngFor="let c of categories">
          <img [src]="c.imageUrl || 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200'" [alt]="c.name" />
          <div class="cat-body">
            <div class="cat-name-row">
              <h3>{{c.name}}</h3>
              <span class="badge" [class.badge-success]="c.active" [class.badge-danger]="!c.active">{{c.active ? 'Active' : 'Inactive'}}</span>
            </div>
            <p>{{c.description || 'No description'}}</p>
            <div class="cat-actions">
              <button class="btn btn-outline btn-sm" (click)="editCat(c)">Edit</button>
              <button class="btn btn-danger btn-sm" (click)="deleteCat(c.id!)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{editMode ? 'Edit Category' : 'Add Category'}}</h3>
          <button class="close-btn" (click)="closeModal()">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group"><label>Name *</label><input [(ngModel)]="form.name" placeholder="Category name" /></div>
          <div class="form-group"><label>Description</label><textarea [(ngModel)]="form.description" rows="3" placeholder="Category description"></textarea></div>
          <div class="form-group"><label>Image URL</label><input [(ngModel)]="form.imageUrl" placeholder="https://..." /></div>
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" [(ngModel)]="form.active" style="width:auto" /> Active</label>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline" (click)="closeModal()">Cancel</button>
          <button class="btn btn-primary" (click)="save()" [disabled]="saving">{{saving ? 'Saving...' : (editMode ? 'Update' : 'Create')}}</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-page { max-width: 1100px; margin: 0 auto; padding: 40px 24px; }
    .page-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
    .page-top h1 { font-size: 1.8rem; margin-bottom: 4px; }
    .page-top p { color: #888; font-size: 14px; }
    .cat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .cat-card { background: white; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 16px rgba(0,0,0,0.07); }
    .cat-card img { width: 100%; height: 140px; object-fit: cover; }
    .cat-body { padding: 16px; }
    .cat-name-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    .cat-name-row h3 { font-size: 1rem; font-weight: 600; }
    .cat-body p { font-size: 13px; color: #888; margin-bottom: 14px; }
    .cat-actions { display: flex; gap: 8px; }
    @media (max-width: 768px) { .cat-grid { grid-template-columns: repeat(2, 1fr); } }
  `]
})
export class AdminCategoriesComponent implements OnInit {
  categories: Category[] = [];
  showModal = false; editMode = false; editId: number | null = null;
  saving = false; msg = ''; err = '';
  form: any = { name: '', description: '', imageUrl: '', active: true };

  constructor(private categoryService: CategoryService) {}
  ngOnInit() { this.load(); }
  load() { this.categoryService.getAllAdmin().subscribe(r => this.categories = r.data || []); }
  openModal() { this.editMode = false; this.editId = null; this.form = { name: '', description: '', imageUrl: '', active: true }; this.showModal = true; }
  closeModal() { this.showModal = false; }
  editCat(c: Category) { this.editMode = true; this.editId = c.id!; this.form = { name: c.name, description: c.description, imageUrl: c.imageUrl, active: c.active }; this.showModal = true; }
  save() {
    if (!this.form.name) { this.err = 'Name is required'; return; }
    this.saving = true; this.msg = ''; this.err = '';
    const obs = this.editMode ? this.categoryService.update(this.editId!, this.form) : this.categoryService.create(this.form);
    obs.subscribe({ next: r => { this.msg = r.message; this.load(); this.closeModal(); this.saving = false; setTimeout(() => this.msg = '', 3000); }, error: e => { this.err = e.error?.message || 'Error'; this.saving = false; } });
  }
  deleteCat(id: number) {
    if (!confirm('Delete this category?')) return;
    this.categoryService.delete(id).subscribe({ next: () => { this.load(); this.msg = 'Deleted!'; setTimeout(() => this.msg = '', 3000); }, error: e => this.err = e.error?.message || 'Error' });
  }
}
