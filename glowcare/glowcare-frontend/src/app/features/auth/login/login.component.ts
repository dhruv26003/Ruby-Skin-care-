import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="auth-page">
      <div class="container auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <span class="auth-leaf">🌿</span>
            <h1>Welcome Back</h1>
            <p>Sign in to access your saved skincare rituals, track delivery, and unlock member rewards.</p>
          </div>

          <!-- Demo Quick Fill Assist Bar -->
          <div class="demo-fill-box">
            <span class="demo-tag">DEMO MODE ONE-CLICK FILL:</span>
            <div class="demo-buttons">
              <button type="button" class="btn-demo-pill" (click)="fillAdmin()">
                🔑 Admin Demo (admin&#64;rubycare.com)
              </button>
              <button type="button" class="btn-demo-pill" (click)="fillManager()">
                🛡️ Manager Demo (manager&#64;rubycare.com)
              </button>
              <button type="button" class="btn-demo-pill" (click)="fillCustomer()">
                👤 Customer Demo (customer&#64;rubycare.com)
              </button>
            </div>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="loginEmail">Email Address</label>
              <input
                id="loginEmail"
                type="email"
                formControlName="email"
                class="form-control"
                placeholder="name@example.com"
              />
              @if (f['email'].touched && f['email'].invalid) {
                <span class="form-error">Please enter a valid email address.</span>
              }
            </div>

            <div class="form-group">
              <div class="password-label-row">
                <label class="form-label" for="loginPass">Password</label>
                <a routerLink="/forgot-password" class="forgot-link">Forgot password?</a>
              </div>
              <input
                id="loginPass"
                type="password"
                formControlName="password"
                class="form-control"
                placeholder="••••••••"
              />
              @if (f['password'].touched && f['password'].invalid) {
                <span class="form-error">Password must be at least 6 characters.</span>
              }
            </div>

            <button type="submit" class="btn btn-primary btn-lg auth-submit-btn" [disabled]="isLoading || loginForm.invalid">
              {{ isLoading ? 'Signing In...' : 'Sign In to RubyCare' }}
            </button>
          </form>

          <div class="auth-footer">
            <p>Do not have an account yet? <a routerLink="/register">Create an account</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 80vh;
      display: flex;
      align-items: center;
      padding: 3rem 0;
      background: var(--color-soft-white, #E8E7DF);
    }

    .auth-container {
      max-width: 500px;
    }

    .auth-card {
      background: var(--color-soft-white-pure, #FAF9F5);
      border: 1px solid var(--color-border, rgba(46, 61, 40, 0.12));
      border-radius: var(--radius-xl, 36px);
      padding: clamp(2rem, 5vw, 3rem);
      box-shadow: 0 18px 45px rgba(46, 61, 40, 0.08);
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2rem;

      .auth-leaf {
        font-size: 2.2rem;
        display: block;
        margin-bottom: 0.5rem;
      }

      h1 {
        font-size: 2rem;
        margin-bottom: 0.5rem;
        color: var(--color-deep-olive, #2E3D28);
      }
      p {
        font-size: 0.9rem;
        line-height: 1.5;
        color: var(--color-muted, #5C6B55);
      }
    }

    .demo-fill-box {
      background: var(--color-soft-white, #E8E7DF);
      border: 1px dashed var(--color-sage-border, rgba(165, 179, 135, 0.5));
      border-radius: var(--radius-sm, 10px);
      padding: 0.85rem;
      margin-bottom: 1.75rem;

      .demo-tag {
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--color-sage-dark, #7D8E60);
        display: block;
        margin-bottom: 0.4rem;
      }

      .demo-buttons {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;

        .btn-demo-pill {
          background: var(--color-soft-white-pure, #FAF9F5);
          border: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
          border-radius: var(--radius-xs, 6px);
          font-size: 0.775rem;
          padding: 0.35rem 0.65rem;
          text-align: left;
          cursor: pointer;
          color: var(--color-deep-olive, #2E3D28);
          transition: all 0.15s;

          &:hover {
            background: var(--color-sage-soft, rgba(165, 179, 135, 0.2));
            border-color: var(--color-sage, #A5B387);
          }
        }
      }
    }

    .password-label-row {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .forgot-link {
        font-size: 0.75rem;
        color: var(--color-sage-dark, #7D8E60);
        text-decoration: underline;
      }
    }

    .auth-submit-btn {
      width: 100%;
      margin-top: 1rem;
    }

    .auth-footer {
      text-align: center;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
      font-size: 0.875rem;
      color: var(--color-muted, #5C6B55);

      a {
        color: var(--color-deep-olive, #2E3D28);
        font-weight: 600;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  public isLoading: boolean = false;
  private returnUrl: string = '/';

  public loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  get f() {
    return this.loginForm.controls;
  }

  public fillAdmin(): void {
    this.loginForm.patchValue({
      email: 'admin@rubycare.com',
      password: 'Admin@123'
    });
  }

  public fillManager(): void {
    this.loginForm.patchValue({
      email: 'manager@rubycare.com',
      password: 'Admin@123'
    });
  }

  public fillCustomer(): void {
    this.loginForm.patchValue({
      email: 'customer@rubycare.com',
      password: 'Customer@123'
    });
  }

  public onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigateByUrl(this.returnUrl);
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
