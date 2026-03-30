import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">🛍 ShopVibe</div>
          <h2>Welcome Back</h2>
          <p>Sign in to your account to continue</p>
        </div>
        <div class="alert alert-error" *ngIf="error">{{error}}</div>
        <div class="form-group">
          <label>Username</label>
          <input type="text" [(ngModel)]="username" placeholder="Enter username" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" [(ngModel)]="password" (keyup.enter)="login()" placeholder="Enter password" />
        </div>
        <button class="btn btn-primary" style="width:100%; margin-bottom:16px" (click)="login()" [disabled]="loading">
          {{loading ? 'Signing in...' : 'Sign In'}}
        </button>
        <div class="demo-creds">
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin / admin123</p>
          <p>User: user / user123</p>
        </div>
        <p class="auth-footer">Don't have an account? <a routerLink="/auth/register">Create one</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { min-height: 80vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f8f7f4 0%, #ede9e3 100%); padding: 40px 20px; }
    .auth-card { background: white; border-radius: 20px; padding: 48px; width: 100%; max-width: 420px; box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
    .auth-logo { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #1a1a2e; margin-bottom: 8px; }
    .auth-header { text-align: center; margin-bottom: 32px; }
    .auth-header h2 { font-size: 1.8rem; margin-bottom: 8px; }
    .auth-header p { color: #666; font-size: 15px; }
    .demo-creds { background: #f8f7f4; border-radius: 10px; padding: 16px; margin-bottom: 20px; font-size: 13px; color: #555; line-height: 1.8; }
    .auth-footer { text-align: center; font-size: 14px; color: #666; }
    .auth-footer a { color: #e94560; font-weight: 600; }
  `]
})
export class LoginComponent {
  username = ''; password = ''; error = ''; loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    if (!this.username || !this.password) { this.error = 'Please fill all fields'; return; }
    this.loading = true; this.error = '';
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        if (res.success) this.router.navigate([res.data.role === 'ADMIN' ? '/admin' : '/']);
        else { this.error = res.message; this.loading = false; }
      },
      error: (err) => { this.error = err.error?.message || 'Login failed'; this.loading = false; }
    });
  }
}
