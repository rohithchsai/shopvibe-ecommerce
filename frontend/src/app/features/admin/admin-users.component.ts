import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/models';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-page">
      <div class="page-top">
        <div><h1>👥 Users Management</h1><p>{{users.length}} registered users</p></div>
        <a routerLink="/admin" class="btn btn-outline btn-sm">← Dashboard</a>
      </div>
      <div class="alert alert-success" *ngIf="msg">{{msg}}</div>
      <div class="alert alert-error" *ngIf="err">{{err}}</div>
      <div class="card" style="overflow:auto">
        <table class="table">
          <thead><tr><th>ID</th><th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let u of users">
              <td>{{u.id}}</td>
              <td>{{u.firstName}} {{u.lastName}}</td>
              <td><strong>{{u.username}}</strong></td>
              <td>{{u.email}}</td>
              <td><span class="badge" [class.badge-warning]="u.role === 'ADMIN'" [class.badge-success]="u.role !== 'ADMIN'">{{u.role}}</span></td>
              <td><span class="badge" [class.badge-success]="u.active" [class.badge-danger]="!u.active">{{u.active ? 'Active' : 'Inactive'}}</span></td>
              <td>
                <button class="btn btn-outline btn-sm" style="margin-right:6px" (click)="toggle(u)">{{u.active ? 'Disable' : 'Enable'}}</button>
                <button class="btn btn-danger btn-sm" (click)="deleteUser(u.id!)" [disabled]="u.role === 'ADMIN'">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-page { max-width: 1100px; margin: 0 auto; padding: 40px 24px; }
    .page-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; }
    .page-top h1 { font-size: 1.8rem; margin-bottom: 4px; }
    .page-top p { color: #888; font-size: 14px; }
  `]
})
export class AdminUsersComponent implements OnInit {
  users: User[] = [];
  msg = ''; err = '';
  constructor(private userService: UserService) {}
  ngOnInit() { this.load(); }
  load() { this.userService.getAll().subscribe(r => this.users = r.data || []); }
  toggle(u: User) {
    this.userService.toggle(u.id!).subscribe({ next: () => { this.load(); this.msg = 'User status updated'; setTimeout(() => this.msg = '', 3000); }, error: e => this.err = e.error?.message || 'Error' });
  }
  deleteUser(id: number) {
    if (!confirm('Delete this user?')) return;
    this.userService.delete(id).subscribe({ next: () => { this.load(); this.msg = 'User deleted'; setTimeout(() => this.msg = '', 3000); }, error: e => this.err = e.error?.message || 'Error' });
  }
}
