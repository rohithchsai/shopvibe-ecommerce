import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">🛍 ShopVibe</div>
          <h2>Create Account</h2>
          <p>Join thousands of happy shoppers</p>
        </div>
        <div class="alert alert-error" *ngIf="error">{{error}}</div>
        <div class="alert alert-success" *ngIf="success">{{success}}</div>
        <div class="grid-2">
          <div class="form-group">
            <label>First Name</label>
            <input type="text" [(ngModel)]="form.firstName" placeholder="John" />
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" [(ngModel)]="form.lastName" placeholder="Doe" />
          </div>
        </div>
        <div class="form-group">
          <label>Username</label>
          <input type="text" [(ngModel)]="form.username" placeholder="Choose a username" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" [(ngModel)]="form.email" placeholder="john@example.com" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" [(ngModel)]="form.password" placeholder="Min 6 characters" />
        </div>
        <button class="btn btn-primary" style="width:100%; margin-bottom:16px" (click)="register()" [disabled]="loading">
          {{loading ? 'Creating Account...' : 'Create Account'}}
        </button>
        <p class="auth-footer">Already have an account? <a routerLink="/auth/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { min-height: 80vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f8f7f4 0%, #ede9e3 100%); padding: 40px 20px; }
    .auth-card { background: white; border-radius: 20px; padding: 48px; width: 100%; max-width: 480px; box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
    .auth-logo { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #1a1a2e; margin-bottom: 8px; }
    .auth-header { text-align: center; margin-bottom: 32px; }
    .auth-header h2 { font-size: 1.8rem; margin-bottom: 8px; }
    .auth-header p { color: #666; font-size: 15px; }
    .auth-footer { text-align: center; font-size: 14px; color: #666; }
    .auth-footer a { color: #e94560; font-weight: 600; }
  `]
})
export class RegisterComponent {
  form = { firstName: '', lastName: '', username: '', email: '', password: '' };
  error = ''; success = ''; loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    const { username, email, password } = this.form;
    if (!username || !email || !password) { this.error = 'Please fill required fields'; return; }
    this.loading = true; this.error = '';
    this.auth.register(this.form).subscribe({
      next: (res) => {
        if (res.success) { this.success = 'Account created! Redirecting...'; setTimeout(() => this.router.navigate(['/']), 1500); }
        else { this.error = res.message; this.loading = false; }
      },
      error: (err) => { this.error = err.error?.message || 'Registration failed'; this.loading = false; }
    });
  }
}
