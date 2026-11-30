import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="auth-page architectural-grid">
      <div class="glow-orb"></div>
      <div class="container auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="badge-tag">[ CREDENTIAL RECOVERY ]</div>
            <h1>Reset Your Password</h1>
            <p>Enter the email address tied to your account and we will dispatch password recovery instructions.</p>
          </div>

          <!-- Academic Demo Notice -->
          <div class="demo-box">
            <strong>Demonstration Environment Notice:</strong>
            <p>Live SMTP email servers are simulated. You can test authentication using the preconfigured demo accounts:</p>
            <ul>
              <li><strong>Admin:</strong> admin&#64;rubycare.com (Password: Admin&#64;123)</li>
              <li><strong>Customer:</strong> customer&#64;rubycare.com (Password: Customer&#64;123)</li>
            </ul>
          </div>

          <form (submit)="onSubmit($event)" class="auth-form">
            <div class="form-group">
              <label class="form-label" for="resetEmail">Registered Email</label>
              <input
                id="resetEmail"
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                class="form-control"
                placeholder="name@example.com"
              />
            </div>

            <button type="submit" class="btn btn-primary btn-lg auth-submit-btn" [disabled]="isLoading || !email">
              {{ isLoading ? 'Dispatching...' : 'Request Reset Link' }}
            </button>
          </form>

          <div class="auth-footer">
            <p>Remember your password? <a routerLink="/login">Back to Sign In</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 85vh;
      display: flex;
      align-items: center;
      padding: 4rem 1.5rem;
      background: var(--color-soft-white, #E8E7DF);
      position: relative;
      overflow: hidden;
    }

    .glow-orb {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 520px;
      height: 520px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(165, 179, 135, 0.25) 0%, rgba(232, 231, 223, 0) 70%);
      pointer-events: none;
    }

    .auth-container {
      max-width: 520px;
      position: relative;
      z-index: 2;
    }

    .auth-card {
      background: rgba(255, 255, 255, 0.78);
      border: 1px solid rgba(165, 179, 135, 0.35);
      border-radius: 28px;
      padding: clamp(2.25rem, 5vw, 3.25rem);
      box-shadow: 0 20px 48px rgba(46, 61, 40, 0.08);
      backdrop-filter: blur(14px);
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2rem;

      .badge-tag {
        display: inline-block;
        padding: 0.35rem 0.85rem;
        background: rgba(165, 179, 135, 0.2);
        border: 1px solid var(--color-sage, #A5B387);
        border-radius: 999px;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 0.85rem;
      }

      h1 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: 2.2rem;
        font-weight: 500;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 0.5rem;
      }
      p {
        font-size: 0.95rem;
        line-height: 1.6;
        color: #4A5B44;
      }
    }

    .demo-box {
      background: rgba(165, 179, 135, 0.12);
      border: 1px solid rgba(165, 179, 135, 0.3);
      border-radius: 16px;
      padding: 1.25rem;
      font-size: 0.825rem;
      margin-bottom: 1.75rem;

      strong {
        color: var(--color-deep-olive, #2E3D28);
        display: block;
        margin-bottom: 0.25rem;
        font-weight: 600;
      }
      p {
        margin-bottom: 0.5rem;
        color: #3E4D38;
      }

      ul {
        margin-left: 1.25rem;
        color: #4A5B44;
        li { margin-bottom: 0.25rem; }
      }
    }

    .form-group {
      margin-bottom: 1.25rem;
    }

    .form-label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--color-deep-olive, #2E3D28);
    }

    .form-control {
      width: 100%;
      padding: 0.85rem 1.15rem;
      border-radius: 14px;
      border: 1px solid rgba(165, 179, 135, 0.4);
      background: rgba(255, 255, 255, 0.85);
      font-size: 0.95rem;
      color: var(--color-deep-olive, #2E3D28);
      transition: all 0.2s ease;

      &:focus {
        outline: none;
        border-color: var(--color-deep-olive, #2E3D28);
        box-shadow: 0 0 0 3px rgba(165, 179, 135, 0.25);
        background: #fff;
      }
    }

    .auth-submit-btn {
      width: 100%;
      margin-top: 1rem;
      background: var(--color-deep-olive, #2E3D28);
      color: #FAF9F5;
      padding: 0.95rem;
      border-radius: 999px;
      font-weight: 600;
      letter-spacing: 0.05em;
      transition: all 0.3s ease;

      &:hover:not(:disabled) {
        background: #1F2A1B;
        box-shadow: 0 8px 24px rgba(46, 61, 40, 0.25);
        transform: translateY(-1px);
      }
    }

    .auth-footer {
      text-align: center;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(165, 179, 135, 0.25);
      font-size: 0.9rem;
      color: #4A5B44;

      a {
        color: var(--color-deep-olive, #2E3D28);
        font-weight: 700;
        text-decoration: underline;
        text-underline-offset: 4px;

        &:hover {
          color: #1F2A1B;
        }
      }
    }
  `]
})
export class ForgotPasswordComponent {
  private readonly authService = inject(AuthService);

  public email: string = '';
  public isLoading: boolean = false;

  public onSubmit(e: Event): void {
    e.preventDefault();
    if (!this.email) return;

    this.isLoading = true;
    this.authService.forgotPassword(this.email).subscribe({
      next: () => {
        this.isLoading = false;
        this.email = '';
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }
}
