import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="not-found-page architectural-grid">
      <div class="glow-orb"></div>
      <div class="container not-found-content">
        <div class="editorial-badge">
          <span>[ 404 · BOTANICAL ARCHIVES ]</span>
        </div>
        <h1 class="error-code">404</h1>
        <h2>Formulation Not Found</h2>
        <p>The botanical ritual or page you are seeking might have been reformulated, renamed, or relocated to our archival sanctuary.</p>
        <div class="actions">
          <a routerLink="/" class="btn btn-primary btn-lg">Return To Sanctuary</a>
          <a routerLink="/products" class="btn btn-secondary btn-lg">Explore Formulations</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-page {
      min-height: 75vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 5rem 1.5rem;
      background: var(--color-soft-white, #E8E7DF);
      position: relative;
      overflow: hidden;
    }

    .glow-orb {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 480px;
      height: 480px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(165, 179, 135, 0.22) 0%, rgba(232, 231, 223, 0) 70%);
      pointer-events: none;
    }

    .not-found-content {
      max-width: 580px;
      position: relative;
      z-index: 2;
      background: rgba(255, 255, 255, 0.7);
      padding: 3.5rem 2.5rem;
      border-radius: 24px;
      border: 1px solid rgba(165, 179, 135, 0.35);
      backdrop-filter: blur(12px);
      box-shadow: 0 16px 40px rgba(46, 61, 40, 0.08);

      .editorial-badge {
        display: inline-block;
        padding: 0.35rem 0.9rem;
        border-radius: 999px;
        background: rgba(165, 179, 135, 0.2);
        border: 1px solid var(--color-sage, #A5B387);
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 1.25rem;
      }

      .error-code {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: 6rem;
        font-weight: 300;
        color: var(--color-deep-olive, #2E3D28);
        line-height: 0.95;
        margin-bottom: 0.5rem;
        letter-spacing: -0.02em;
      }

      h2 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: 2.2rem;
        font-weight: 500;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 1rem;
      }

      p {
        color: #4A5B44;
        font-size: 1.05rem;
        line-height: 1.7;
        margin-bottom: 2.25rem;
      }

      .actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
      }
    }
  `]
})
export class NotFoundComponent {}
