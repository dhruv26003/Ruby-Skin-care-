import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { RatingStarsComponent } from '../../shared/components/rating-stars/rating-stars.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent, RatingStarsComponent],
  template: `
    <!-- 1. HERO BANNER - ARCHITECTURAL BOTANICAL CALM -->
    <section class="hero-section architectural-grid">
      <!-- Ambient Botanical Glow Halo -->
      <div class="ambient-glow" aria-hidden="true"></div>

      <!-- Corner Crosshair Technical Accents (+) -->
      <span class="corner-crosshair top-left">+</span>
      <span class="corner-crosshair top-right">+</span>
      <span class="corner-crosshair bottom-left">+</span>
      <span class="corner-crosshair bottom-right">+</span>

      <div class="container hero-container">
        <!-- Left Content -->
        <div class="hero-content">
          <!-- Editorial Coordinate Header -->
          <div class="editorial-coordinate">
            <span class="coord-dot"></span>
            <span class="coord-text">[ 28°40' N // CONSCIOUS BOTANICAL FORMULATIONS ]</span>
            <span class="coord-edition">VOL. 01 / RESTORATION</span>
          </div>

          <!-- Editorial Eyebrow from Inspiration Mockup -->
          <div class="editorial-eyebrow">DESIGN FOR A CALMER</div>

          <!-- Main Bold Headline -->
          <h1 class="hero-title">TOMORROW<span class="hero-period">.</span></h1>

          <p class="hero-description">
            Experience the harmony of potent botanical extracts and dermatological actives. Crafted to restore, illuminate, and safeguard your skin barrier with lasting elegance.
          </p>

          <!-- Call to Action Buttons -->
          <div class="hero-actions">
            <a routerLink="/products" class="btn btn-primary btn-lg">
              <span>Shop The Collection</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a routerLink="/skincare-guide" class="btn btn-secondary btn-lg">
              <span>Explore Routines</span>
            </a>
          </div>

          <!-- Botanical Guarantees Pills -->
          <div class="hero-guarantees">
            <div class="guarantee-pill">
              <span class="pill-dot">✦</span>
              <span>100% Vegan & Cruelty-Free</span>
            </div>
            <div class="guarantee-pill">
              <span class="pill-dot">✦</span>
              <span>Dermatologically Tested</span>
            </div>
            <div class="guarantee-pill">
              <span class="pill-dot">✦</span>
              <span>Sustainably Sourced</span>
            </div>
          </div>
        </div>

        <!-- Right Visual Showcase -->
        <div class="hero-image-wrap">
          <div class="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80"
              alt="RubyCare Botanical Formulations and Serum"
              class="hero-img"
            />
            <div class="hero-image-overlay"></div>

            <!-- Floating Frosted Glass Organic Badge (Inspiration Design) -->
            <div class="frosted-glass-organic-badge">
              <div class="glass-inner">
                <span class="glass-cross">+</span >
                <span class="glass-tag">BOTANICAL CLINICAL EXTRACT</span>
                <span class="glass-highlight">pH 5.5 · MICROBIOME BALANCED</span>
              </div>
            </div>

            <!-- Floating Clinical Results Card -->
            <div class="hero-floating-badge glass-panel">
              <div class="badge-head">
                <span class="badge-number">98%</span>
                <span class="badge-chip">CLINICAL</span>
              </div>
              <span class="badge-text">Noticed visible radiance & barrier recovery in 14 days</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. FOUR PILLARS / BENEFITS SECTION -->
    <section class="benefits-section">
      <div class="container">
        <div class="benefits-grid">
          <div class="benefit-card">
            <div class="benefit-icon-wrap">
              <span class="benefit-icon">🌿</span>
            </div>
            <h4>Clean Botanical Actives</h4>
            <p>Formulated without sulfates, parabens, synthetic dyes, or aggressive drying alcohols.</p>
          </div>
          <div class="benefit-card">
            <div class="benefit-icon-wrap">
              <span class="benefit-icon">🔬</span>
            </div>
            <h4>Clinically Backed</h4>
            <p>Every active is dosed at proven therapeutic concentrations for visible dermal harmony.</p>
          </div>
          <div class="benefit-card">
            <div class="benefit-icon-wrap">
              <span class="benefit-icon">💧</span>
            </div>
            <h4>Barrier-First Philosophy</h4>
            <p>Formulas engineered to nourish and fortify your lipid barrier, preventing dehydration.</p>
          </div>
          <div class="benefit-card">
            <div class="benefit-icon-wrap">
              <span class="benefit-icon">🐰</span>
            </div>
            <h4>Ethical & Cruelty-Free</h4>
            <p>Certified Leaping Bunny cruelty-free, vegan formulations in recyclable glass vessels.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FEATURED CATEGORIES -->
    <section class="section-padding categories-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tagline">CURATED ESSENTIALS</span>
          <h2>Shop By Daily Ritual</h2>
          <p>Explore targeted botanical formulations crafted for each step of your daily skincare regimen.</p>
        </div>

        <div class="categories-grid">
          @for (cat of categories(); track cat.slug) {
            <a [routerLink]="['/products']" [queryParams]="{category: cat.slug}" class="category-card">
              <div class="cat-image-wrap">
                <img [src]="cat.image" [alt]="cat.name" class="cat-img" loading="lazy" />
                <div class="cat-overlay"></div>
                <span class="cat-badge-pill">Explore</span>
              </div>
              <div class="cat-details">
                <h3 class="cat-name">{{ cat.name }}</h3>
                <span class="cat-link-text">Discover Ritual →</span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- 4. BESTSELLERS SHOWCASE -->
    <section class="section-padding bestsellers-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tagline">BELOVED BY DEVOTEES</span>
          <h2>Best-Selling Formulations</h2>
          <p>Our most awarded treatments celebrated for transformative barrier support and calm radiance.</p>
        </div>

        <div class="grid-4">
          @for (product of bestsellers(); track product.id || product._id) {
            <app-product-card [product]="product"></app-product-card>
          }
        </div>

        <div class="section-footer-cta">
          <a routerLink="/products" class="btn btn-outline btn-lg">View All Formulations</a>
        </div>
      </div>
    </section>

    <!-- 5. EDITORIAL PROMO BANNER (DEEP OLIVE LUXURY CANVAS) -->
    <section class="promo-banner-section">
      <div class="container">
        <div class="promo-card">
          <div class="promo-content">
            <div class="promo-editorial-tag">THE RADIANCE RITUAL // CLINICAL LAB</div>
            <h2>Awaken Dull Skin With Pure Vitamin C & Kakadu Plum</h2>
            <p>
              Infused with 15% pure stabilized L-Ascorbic Acid and cold-pressed Australian botanicals, our award-winning Radiance C+ Elixir neutralizes free radicals while diminishing hyperpigmentation.
            </p>
            <div class="promo-stats">
              <div class="stat-item">
                <strong>+42%</strong>
                <span>Skin Elasticity</span>
              </div>
              <div class="stat-item">
                <strong>-38%</strong>
                <span>Visible Dark Spots</span>
              </div>
              <div class="stat-item">
                <strong>24h</strong>
                <span>Dermal Hydration</span>
              </div>
            </div>
            <a routerLink="/products" class="btn btn-accent btn-lg">
              <span>Discover Radiance C+</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
          <div class="promo-media">
            <img
              src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80"
              alt="Radiance C+ Botanical Serum Vessel"
              class="promo-img"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 6. NEW ARRIVALS -->
    <section class="section-padding new-arrivals-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tagline">FRESH FROM THE LAB</span>
          <h2>New Botanical Innovations</h2>
          <p>Cutting-edge biomimetic peptides, calming adaptogens, and multi-molecular hydration therapies.</p>
        </div>

        <div class="grid-4">
          @for (product of newArrivals(); track product.id || product._id) {
            <app-product-card [product]="product"></app-product-card>
          }
        </div>
      </div>
    </section>

    <!-- 7. CUSTOMER TESTIMONIALS -->
    <section class="section-padding testimonials-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tagline">DOCUMENTED RESULTS</span>
          <h2>Loved By Devoted Skin Enthusiasts</h2>
          <p>Read authentic experiences from verified customers sharing their daily routine milestones.</p>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="test-rating">
              <app-rating-stars [rating]="5"></app-rating-stars>
            </div>
            <p class="test-quote">
              "The Cloud Hydration Barrier Cream is an absolute miracle. After damaging my skin barrier with aggressive acids, this formula brought immediate soothing relief and restored my skin's supple glow in just 3 days."
            </p>
            <div class="test-author">
              <span class="author-name">Dr. Clara Thorne</span>
              <span class="author-role">Dermatology Resident • Verified Client</span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="test-rating">
              <app-rating-stars [rating]="5"></app-rating-stars>
            </div>
            <p class="test-quote">
              "Finding a mineral sunscreen that doesn't leave any chalky white cast seemed impossible until RubyCare. The Invisible Sheer SPF is silky, matte, and gives weightless protection every single day."
            </p>
            <div class="test-author">
              <span class="author-name">Amara Okafor</span>
              <span class="author-role">Beauty Editor • Verified Client</span>
            </div>
          </div>

          <div class="testimonial-card">
            <div class="test-rating">
              <app-rating-stars [rating]="5"></app-rating-stars>
            </div>
            <p class="test-quote">
              "The Radiance C+ Serum completely elevated my morning skincare ritual. Within one month of daily use, my stubborn post-inflammatory redness faded, and my complexion looks wonderfully calm."
            </p>
            <div class="test-author">
              <span class="author-name">Julian Vance</span>
              <span class="author-role">Lifestyle Creator • Verified Client</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. SKINCARE ROUTINE GUIDE TEASER -->
    <section class="routine-teaser-section">
      <div class="container">
        <div class="routine-banner">
          <div class="routine-text">
            <span class="routine-tag">PERSONALIZED SKIN ARCHITECTURE</span>
            <h2>Not Sure Where To Begin?</h2>
            <p>
              Explore our interactive ritual guide. Learn how to layer gentle cleansers, balancing toners, serums, and barrier shield protectors tailored to your specific skin profile.
            </p>
            <a routerLink="/skincare-guide" class="btn btn-accent btn-lg">
              <span>Explore Routine Guide</span>
            </a>
          </div>
          <div class="routine-steps-preview">
            <div class="step-pill">
              <span class="step-num">01</span>
              <span>Cleanse Gently</span>
            </div>
            <div class="step-pill">
              <span class="step-num">02</span>
              <span>Balance & Tone</span>
            </div>
            <div class="step-pill">
              <span class="step-num">03</span>
              <span>Target & Nourish</span>
            </div>
            <div class="step-pill">
              <span class="step-num">04</span>
              <span>Shield With SPF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* 1. Hero Section - Soft White Mineral Grid */
    .hero-section {
      position: relative;
      background-color: var(--color-soft-white, #E8E7DF);
      padding: clamp(3.5rem, 7vw, 6rem) 0 clamp(3rem, 6vw, 5rem) 0;
      overflow: hidden;
      border-bottom: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
    }

    /* Ambient Sage Radial Glow */
    .ambient-glow {
      position: absolute;
      top: -20%;
      right: 10%;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(165, 179, 135, 0.28) 0%, rgba(232, 231, 223, 0) 70%);
      pointer-events: none;
      z-index: 0;
    }

    /* Technical Corner Crosshairs (+) */
    .corner-crosshair {
      position: absolute;
      color: var(--color-sage-dark, #7D8E60);
      font-family: var(--font-sans);
      font-size: 16px;
      font-weight: 300;
      opacity: 0.6;
      user-select: none;
      pointer-events: none;
      z-index: 1;

      &.top-left { top: 1.5rem; left: 1.5rem; }
      &.top-right { top: 1.5rem; right: 1.5rem; }
      &.bottom-left { bottom: 1.5rem; left: 1.5rem; }
      &.bottom-right { bottom: 1.5rem; right: 1.5rem; }
    }

    .hero-container {
      position: relative;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      align-items: center;
      gap: 4rem;
      z-index: 2;
    }

    /* Editorial Coordinate Header */
    .editorial-coordinate {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.72rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      font-weight: 600;
      color: var(--color-deep-olive, #2E3D28);
      background: rgba(250, 249, 245, 0.7);
      backdrop-filter: blur(8px);
      padding: 0.35rem 0.9rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--color-border);
      margin-bottom: 1.5rem;

      .coord-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: var(--color-sage-dark, #7D8E60);
      }

      .coord-edition {
        color: var(--color-muted, #5C6B55);
        font-weight: 500;
      }
    }

    /* Editorial Eyebrow matching Inspiration Screenshot */
    .editorial-eyebrow {
      font-family: var(--font-sans);
      font-size: clamp(0.9rem, 1.4vw, 1.15rem);
      font-weight: 600;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--color-deep-olive, #2E3D28);
      margin-bottom: 0.35rem;
    }

    /* Hero Bold Headline */
    .hero-title {
      font-family: var(--font-display, Georgia, serif);
      font-size: clamp(3rem, 6.2vw, 5.2rem);
      font-weight: 600;
      line-height: 1.05;
      letter-spacing: -0.02em;
      color: var(--color-deep-olive, #2E3D28);
      margin-bottom: 1.5rem;

      .hero-period {
        color: var(--color-sage, #A5B387);
      }
    }

    .hero-description {
      font-size: 1.1rem;
      line-height: 1.75;
      color: var(--color-muted, #5C6B55);
      margin-bottom: 2.25rem;
      max-width: 540px;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      margin-bottom: 2.75rem;
      flex-wrap: wrap;
    }

    .hero-guarantees {
      display: flex;
      gap: 1.25rem;
      flex-wrap: wrap;
      padding-top: 1.75rem;
      border-top: 1px solid var(--color-border, rgba(46, 61, 40, 0.12));

      .guarantee-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.825rem;
        color: var(--color-deep-olive, #2E3D28);
        font-weight: 500;

        .pill-dot {
          color: var(--color-sage-dark, #7D8E60);
          font-size: 0.75rem;
        }
      }
    }

    /* Visual Showcase Frame */
    .hero-image-wrap {
      position: relative;
    }

    .hero-image-frame {
      position: relative;
      border-radius: var(--radius-xl, 36px);
      overflow: hidden;
      border: 1px solid var(--color-border, rgba(46, 61, 40, 0.15));
      box-shadow: 0 24px 60px rgba(46, 61, 40, 0.15);
      background-color: var(--color-soft-white-sunken, #DDDBCF);

      .hero-img {
        width: 100%;
        height: 540px;
        object-fit: cover;
        display: block;
        transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);

        &:hover {
          transform: scale(1.03);
        }
      }

      .hero-image-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(46, 61, 40, 0.05) 0%, rgba(46, 61, 40, 0.25) 100%);
        pointer-events: none;
      }
    }

    /* Floating Frosted Glass Organic Badge (Inspiration Mockup) */
    .frosted-glass-organic-badge {
      position: absolute;
      top: 2rem;
      right: 2rem;
      background: rgba(232, 231, 223, 0.75);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.7);
      border-radius: var(--radius-lg, 24px);
      padding: 0.85rem 1.25rem;
      box-shadow: 0 8px 32px rgba(46, 61, 40, 0.1);
      z-index: 3;

      .glass-inner {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        .glass-cross {
          position: absolute;
          top: 6px;
          right: 8px;
          font-size: 11px;
          color: var(--color-sage-dark, #7D8E60);
        }

        .glass-tag {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-deep-olive, #2E3D28);
        }

        .glass-highlight {
          font-size: 0.72rem;
          color: var(--color-muted, #5C6B55);
          font-weight: 500;
        }
      }
    }

    /* Floating Clinical Result Card */
    .hero-floating-badge {
      position: absolute;
      bottom: 2rem;
      left: 2rem;
      border-radius: var(--radius-md, 16px);
      padding: 1.15rem 1.35rem;
      display: flex;
      flex-direction: column;
      max-width: 220px;
      z-index: 3;

      .badge-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.35rem;

        .badge-number {
          font-family: var(--font-display, Georgia, serif);
          font-size: 2.2rem;
          font-weight: 700;
          color: var(--color-deep-olive, #2E3D28);
          line-height: 1;
        }

        .badge-chip {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 0.15rem 0.45rem;
          background: var(--color-sage, #A5B387);
          color: var(--color-deep-olive-dark, #1A2417);
          border-radius: var(--radius-full);
        }
      }

      .badge-text {
        font-size: 0.78rem;
        color: var(--color-deep-olive, #2E3D28);
        font-weight: 500;
        line-height: 1.35;
      }
    }

    /* 2. Benefits 4-Pillars */
    .benefits-section {
      background-color: var(--color-soft-white-pure, #FAF9F5);
      padding: 4rem 0;
      border-bottom: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
    }

    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 2.5rem;
    }

    .benefit-card {
      text-align: center;
      padding: 1.25rem 1rem;
      transition: transform var(--transition-normal);

      &:hover {
        transform: translateY(-4px);

        .benefit-icon-wrap {
          background-color: var(--color-sage, #A5B387);
          transform: scale(1.08);
        }
      }

      .benefit-icon-wrap {
        width: 58px;
        height: 58px;
        margin: 0 auto 1.25rem auto;
        border-radius: 50%;
        background-color: var(--color-sage-soft, rgba(165, 179, 135, 0.2));
        border: 1px solid var(--color-sage-border, rgba(165, 179, 135, 0.45));
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
      }

      .benefit-icon {
        font-size: 1.6rem;
      }

      h4 {
        font-family: var(--font-sans);
        font-size: 1.05rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--color-deep-olive, #2E3D28);
      }

      p {
        font-size: 0.875rem;
        color: var(--color-muted, #5C6B55);
        line-height: 1.65;
      }
    }

    /* 3. Categories */
    .categories-section {
      background-color: var(--color-soft-white, #E8E7DF);
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 2rem;
    }

    .category-card {
      position: relative;
      border-radius: var(--radius-md, 16px);
      overflow: hidden;
      background-color: var(--color-soft-white-pure, #FAF9F5);
      border: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
      display: block;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

      &:hover {
        transform: translateY(-6px);
        box-shadow: 0 16px 35px rgba(46, 61, 40, 0.12);
        border-color: var(--color-sage, #A5B387);

        .cat-img {
          transform: scale(1.08);
        }

        .cat-link-text {
          color: var(--color-deep-olive, #2E3D28);
          transform: translateX(4px);
        }
      }

      .cat-image-wrap {
        position: relative;
        height: 240px;
        overflow: hidden;
        background-color: var(--color-soft-white-sunken, #DDDBCF);

        .cat-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cat-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(46, 61, 40, 0.35) 0%, transparent 60%);
        }

        .cat-badge-pill {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          background: rgba(250, 249, 245, 0.88);
          backdrop-filter: blur(8px);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-deep-olive, #2E3D28);
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-full);
          border: 1px solid var(--color-border);
        }
      }

      .cat-details {
        padding: 1.25rem;

        .cat-name {
          font-family: var(--font-sans);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--color-deep-olive, #2E3D28);
          margin-bottom: 0.35rem;
        }

        .cat-link-text {
          font-size: 0.825rem;
          font-weight: 600;
          color: var(--color-sage-dark, #7D8E60);
          display: inline-block;
          transition: all 0.2s ease;
        }
      }
    }

    /* 4. Bestsellers & Section Cta */
    .bestsellers-section {
      background-color: var(--color-soft-white-light, #F2F1EB);
    }

    .section-footer-cta {
      text-align: center;
      margin-top: 3.5rem;
    }

    /* 5. Editorial Promo Banner (Deep Olive Luxury Split) */
    .promo-banner-section {
      padding: clamp(2rem, 5vw, 4rem) 0;
      background-color: var(--color-soft-white, #E8E7DF);
    }

    .promo-card {
      background-color: var(--color-deep-olive, #2E3D28);
      color: var(--color-soft-white-pure, #FAF9F5);
      border-radius: var(--radius-xl, 36px);
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      align-items: center;
      box-shadow: 0 20px 50px rgba(46, 61, 40, 0.25);
      border: 1px solid rgba(165, 179, 135, 0.25);
    }

    .promo-content {
      padding: clamp(2.5rem, 5vw, 4.5rem);

      .promo-editorial-tag {
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--color-sage, #A5B387);
        display: block;
        margin-bottom: 0.75rem;
      }

      h2 {
        color: var(--color-soft-white-pure, #FAF9F5);
        margin-bottom: 1.25rem;
        font-size: clamp(1.9rem, 3.2vw, 2.75rem);
        line-height: 1.2;
      }

      p {
        color: #C0C8BC;
        font-size: 1.05rem;
        line-height: 1.75;
        margin-bottom: 2.25rem;
      }
    }

    .promo-stats {
      display: flex;
      gap: 2.5rem;
      margin-bottom: 2.5rem;

      .stat-item {
        display: flex;
        flex-direction: column;

        strong {
          font-family: var(--font-display, Georgia, serif);
          font-size: 2.2rem;
          color: var(--color-sage, #A5B387);
          line-height: 1;
        }

        span {
          font-size: 0.8rem;
          color: #B5BFB2;
          margin-top: 0.35rem;
        }
      }
    }

    .promo-media {
      height: 100%;
      min-height: 460px;

      .promo-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    /* 6. Testimonials */
    .testimonials-section {
      background-color: var(--color-soft-white-pure, #FAF9F5);
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .testimonial-card {
      background: var(--color-soft-white, #E8E7DF);
      border: 1px solid var(--color-border, rgba(46, 61, 40, 0.1));
      border-radius: var(--radius-md, 16px);
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 18px rgba(46, 61, 40, 0.04);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 30px rgba(46, 61, 40, 0.08);
      }

      .test-rating {
        margin-bottom: 1.25rem;
      }

      .test-quote {
        font-family: var(--font-serif);
        font-size: 1.1rem;
        line-height: 1.7;
        color: var(--color-deep-olive, #2E3D28);
        font-style: italic;
        margin-bottom: 1.75rem;
        flex: 1;
      }

      .test-author {
        display: flex;
        flex-direction: column;
        border-top: 1px solid var(--color-border, rgba(46, 61, 40, 0.12));
        padding-top: 1.15rem;

        .author-name {
          font-weight: 600;
          color: var(--color-deep-olive, #2E3D28);
          font-size: 0.95rem;
        }

        .author-role {
          font-size: 0.78rem;
          color: var(--color-sage-dark, #7D8E60);
          font-weight: 500;
          margin-top: 0.2rem;
        }
      }
    }

    /* 7. Routine Banner */
    .routine-teaser-section {
      padding: 3rem 0 clamp(3rem, 5vw, 5rem) 0;
      background-color: var(--color-soft-white, #E8E7DF);
    }

    .routine-banner {
      background-color: var(--color-deep-olive, #2E3D28);
      color: var(--color-soft-white-pure, #FAF9F5);
      border-radius: var(--radius-xl, 36px);
      padding: clamp(2.5rem, 5vw, 4.5rem);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3.5rem;
      flex-wrap: wrap;
      box-shadow: 0 20px 50px rgba(46, 61, 40, 0.2);

      .routine-text {
        max-width: 560px;

        .routine-tag {
          font-size: 0.72rem;
          letter-spacing: 0.2em;
          color: var(--color-sage, #A5B387);
          font-weight: 700;
          text-transform: uppercase;
          display: block;
          margin-bottom: 0.75rem;
        }

        h2 {
          color: var(--color-soft-white-pure, #FAF9F5);
          margin-bottom: 1rem;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
        }

        p {
          color: #B5BFB2;
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 2rem;
        }
      }

      .routine-steps-preview {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
        min-width: 260px;

        .step-pill {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(165, 179, 135, 0.35);
          backdrop-filter: blur(8px);
          padding: 0.85rem 1.6rem;
          border-radius: var(--radius-full);
          font-size: 0.95rem;
          font-weight: 500;
          letter-spacing: 0.03em;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.25s ease;

          &:hover {
            background: rgba(165, 179, 135, 0.2);
            border-color: var(--color-sage, #A5B387);
            transform: translateX(6px);
          }

          .step-num {
            font-family: var(--font-display, Georgia, serif);
            font-size: 0.85rem;
            color: var(--color-sage, #A5B387);
            font-weight: 700;
          }
        }
      }
    }

    /* Responsive */
    @media (max-width: 992px) {
      .hero-container {
        grid-template-columns: 1fr;
        gap: 3rem;
      }
      .benefits-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .promo-card {
        grid-template-columns: 1fr;
      }
      .promo-media {
        min-height: 300px;
      }
      .testimonials-grid {
        grid-template-columns: 1fr;
      }
      .routine-banner {
        flex-direction: column;
        align-items: flex-start;
        gap: 2.5rem;
      }
    }

    @media (max-width: 600px) {
      .hero-section {
        padding-top: 2.5rem;
        padding-bottom: 3rem;
      }
      .hero-image-frame .hero-img {
        height: clamp(280px, 60vw, 400px);
      }
      .frosted-glass-organic-badge {
        top: 1rem;
        right: 1rem;
        padding: 0.65rem 0.95rem;
      }
      .hero-floating-badge {
        bottom: 1rem;
        left: 1rem;
        padding: 0.75rem 1rem;
        max-width: 180px;

        .badge-head .badge-number {
          font-size: 1.6rem;
        }
        .badge-text {
          font-size: 0.72rem;
        }
      }
      .hero-guarantees {
        flex-direction: column;
        gap: 0.75rem;
      }
      .benefits-grid {
        grid-template-columns: 1fr;
      }
      .promo-content {
        padding: 2.25rem 1.5rem;
      }
      .routine-banner {
        padding: 2.25rem 1.5rem;
      }
    }

    @media (max-width: 480px) {
      .hero-actions {
        flex-direction: column;
        width: 100%;
        .btn {
          width: 100%;
        }
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private readonly productService = inject(ProductService);

  public readonly bestsellers = signal<Product[]>([
    {
      id: 'prod_01',
      _id: 'prod_01',
      name: 'Radiance C+ Brightening Elixir Serum',
      slug: 'radiance-c-brightening-elixir-serum',
      category: 'Serums & Ampoules',
      categorySlug: 'serums',
      price: 1499.0,
      salePrice: 1299.0,
      onSale: true,
      rating: 4.9,
      reviewCount: 142,
      shortDescription: '15% stabilized Vitamin C with Ferulic Acid and Kakadu Plum extract.',
      description: 'An advanced clinical antioxidant treatment formulated with 15% pure L-Ascorbic Acid.',
      images: [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['15% L-Ascorbic Acid', 'Kakadu Plum', 'Ferulic Acid'],
      benefits: ['Fades dark spots', 'Restores collagen'],
      usageInstructions: 'Press 4-5 drops onto cleansed skin every morning.',
      skinTypes: ['All Skin Types'],
      skinConcerns: ['Dullness', 'Dark Spots'],
      stock: 45,
      isFeatured: true,
      isBestseller: true,
      isNewArrival: false,
      size: '30 ml / 1.0 fl. oz.'
    },
    {
      id: 'prod_02',
      _id: 'prod_02',
      name: 'Cloud Hydration Barrier Repair Cream',
      slug: 'cloud-hydration-barrier-repair-cream',
      category: 'Moisturizers & Creams',
      categorySlug: 'moisturizers',
      price: 1599.0,
      onSale: false,
      rating: 4.8,
      reviewCount: 98,
      shortDescription: 'Multi-ceramide and squalane restorative cloud cream for lipid protection.',
      description: 'Formulated with a biomimetic lipid complex featuring 5 essential ceramides.',
      images: [
        'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['5 Ceramides', 'Plant Squalane', 'Colloidal Oat'],
      benefits: ['Shields moisture', 'Soothes inflammation'],
      usageInstructions: 'Smooth generous amount over face morning and evening.',
      skinTypes: ['Dry', 'Sensitive', 'Normal'],
      skinConcerns: ['Dryness', 'Redness'],
      stock: 38,
      isFeatured: true,
      isBestseller: true,
      isNewArrival: false,
      size: '50 ml / 1.7 oz.'
    },
    {
      id: 'prod_03',
      _id: 'prod_03',
      name: 'Phyto-Retinol Bakuchiol Night Nectar',
      slug: 'phyto-retinol-bakuchiol-night-nectar',
      category: 'Serums & Ampoules',
      categorySlug: 'serums',
      price: 1799.0,
      salePrice: 1599.0,
      onSale: true,
      rating: 4.9,
      reviewCount: 76,
      shortDescription: '2% Natural Bakuchiol alternative to retinol without redness or peeling.',
      description: 'Gentle plant-derived cellular renewal nectar infused with botanical squalane.',
      images: [
        'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['2% Bakuchiol', 'Rosehip Seed Oil', 'Squalane'],
      benefits: ['Diminishes fine lines', 'Refines dermal texture'],
      usageInstructions: 'Warm 3 drops between palms and gently press onto face at night.',
      skinTypes: ['All Skin Types', 'Sensitive'],
      skinConcerns: ['Fine Lines', 'Loss of Elasticity'],
      stock: 29,
      isFeatured: true,
      isBestseller: true,
      isNewArrival: false,
      size: '30 ml / 1.0 fl. oz.'
    },
    {
      id: 'prod_04',
      _id: 'prod_04',
      name: 'Invisible Sheer Mineral SPF 50+',
      slug: 'invisible-sheer-mineral-spf-50',
      category: 'Sun Protection',
      categorySlug: 'sunscreens',
      price: 1299.0,
      onSale: false,
      rating: 4.9,
      reviewCount: 112,
      shortDescription: '100% Non-nano zinc oxide mineral shield with zero white cast.',
      description: 'Weightless velvet fluid sunscreen enriched with Green Tea and Niacinamide.',
      images: [
        'https://images.unsplash.com/photo-1598662957563-ee4965d4d72c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['18% Non-Nano Zinc Oxide', 'Niacinamide', 'Green Tea'],
      benefits: ['UVA/UVB Broad Spectrum', 'Zero white cast or greasiness'],
      usageInstructions: 'Apply liberally 15 minutes before sun exposure as last routine step.',
      skinTypes: ['All Skin Types'],
      skinConcerns: ['Sun Damage', 'Hyperpigmentation'],
      stock: 52,
      isFeatured: true,
      isBestseller: true,
      isNewArrival: false,
      size: '50 ml / 1.7 fl. oz.'
    }
  ]);

  public readonly newArrivals = signal<Product[]>([
    {
      id: 'prod_05',
      _id: 'prod_05',
      name: 'Centella Asiatica Calming Mist Essence',
      slug: 'centella-asiatica-calming-mist-essence',
      category: 'Toners & Essences',
      categorySlug: 'toners',
      price: 1099.0,
      onSale: false,
      rating: 4.8,
      reviewCount: 41,
      shortDescription: 'Pure Cica extract and green tea micro-mist for instant calming relief.',
      description: 'Soothes stressed, overheated skin while flooding dermal layers with hydration.',
      images: [
        'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['85% Centella Asiatica', 'Allantoin', 'Green Tea Extract'],
      benefits: ['Instant redness relief', 'Restores epidermal pH'],
      usageInstructions: 'Mist over face after cleansing or throughout the day.',
      skinTypes: ['Sensitive', 'Reactive', 'Combination'],
      skinConcerns: ['Redness', 'Irritation'],
      stock: 40,
      isFeatured: false,
      isBestseller: false,
      isNewArrival: true,
      size: '100 ml / 3.4 fl. oz.'
    },
    {
      id: 'prod_06',
      _id: 'prod_06',
      name: 'Matcha & French Green Clay Purifying Mask',
      slug: 'matcha-french-green-clay-purifying-mask',
      category: 'Face Masks',
      categorySlug: 'masks',
      price: 1399.0,
      salePrice: 1199.0,
      onSale: true,
      rating: 4.7,
      reviewCount: 32,
      shortDescription: 'Detoxifying matcha clay mask that decongests pores without parching skin.',
      description: 'French Montmorillonite clay gently draws out impurities while matcha shields skin.',
      images: [
        'https://images.unsplash.com/photo-1567928815116-f36894086ea7?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['French Green Clay', 'Ceremonial Matcha', 'Spirulina'],
      benefits: ['Unclogs congested pores', 'Clarifies sebum'],
      usageInstructions: 'Apply even layer, leave for 10-12 minutes, rinse with warm water.',
      skinTypes: ['Oily', 'Combination', 'Congested'],
      skinConcerns: ['Enlarged Pores', 'Blemishes'],
      stock: 35,
      isFeatured: false,
      isBestseller: false,
      isNewArrival: true,
      size: '75 ml / 2.5 oz.'
    },
    {
      id: 'prod_07',
      _id: 'prod_07',
      name: 'Peptide Lip Recovery Balm with Agave Nectar',
      slug: 'peptide-lip-recovery-balm',
      category: 'Lip Care',
      categorySlug: 'lip-care',
      price: 699.0,
      onSale: false,
      rating: 4.9,
      reviewCount: 54,
      shortDescription: 'Plumping palmitoyl tripeptide and shea butter overnight cushion balm.',
      description: 'Intensively restores chapped lips, delivering supple, plush softness.',
      images: [
        'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['Tripeptide-1', 'Organic Agave', 'Shea Butter'],
      benefits: ['Deep overnight repair', 'Volumizes lip texture'],
      usageInstructions: 'Apply generously to lips as needed or before sleep.',
      skinTypes: ['All Skin Types'],
      skinConcerns: ['Chapped Lips', 'Dehydration'],
      stock: 60,
      isFeatured: false,
      isBestseller: false,
      isNewArrival: true,
      size: '15 ml / 0.5 oz.'
    },
    {
      id: 'prod_08',
      _id: 'prod_08',
      name: 'Botanical Gentle Jelly Cleanser with Oat Amino',
      slug: 'botanical-gentle-jelly-cleanser',
      category: 'Cleansers',
      categorySlug: 'cleansers',
      price: 1199.0,
      onSale: false,
      rating: 4.8,
      reviewCount: 88,
      shortDescription: 'pH 5.5 cushion jelly that melts makeup and spf without tightening.',
      description: 'Oat amino acid surfactants sweep away sunscreen, pollution, and oil.',
      images: [
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
      ],
      ingredients: ['Oat Amino Acids', 'Chamomile Extract', 'Glycerin'],
      benefits: ['Gentle daily cleansing', 'Maintains lipid barrier'],
      usageInstructions: 'Massage 1-2 pumps onto damp face for 60 seconds, rinse thoroughly.',
      skinTypes: ['All Skin Types', 'Sensitive'],
      skinConcerns: ['Sensitivity', 'Dehydration'],
      stock: 48,
      isFeatured: false,
      isBestseller: false,
      isNewArrival: true,
      size: '150 ml / 5.1 fl. oz.'
    }
  ]);

  public readonly categories = signal<Category[]>([
    {
      id: 'cat_cleansers',
      name: 'Gentle Cleansers',
      slug: 'cleansers',
      description: 'pH-balanced purifying cleansers that protect your skin barrier.',
      image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cat_serums',
      name: 'Serums & Ampoules',
      slug: 'serums',
      description: 'Clinically targeted botanical actives for radiance and cellular renewal.',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cat_moisturizers',
      name: 'Barrier Moisturizers',
      slug: 'moisturizers',
      description: 'Ceramide-rich creams and cloud emulsions for deep 24h nourishment.',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'cat_sunscreens',
      name: 'Mineral Sunscreens',
      slug: 'sunscreens',
      description: 'Invisible sheer broad-spectrum mineral SPF with zero white cast.',
      image: 'https://images.unsplash.com/photo-1598662957563-ee4965d4d72c?auto=format&fit=crop&w=800&q=80'
    }
  ]);

  ngOnInit(): void {
    this.productService.getBestsellers().subscribe({
      next: (res) => {
        if (res?.products?.length) {
          this.bestsellers.set(res.products);
        }
      },
      error: () => {} // Keeps rich fallback signal values
    });

    this.productService.getNewArrivals().subscribe({
      next: (res) => {
        if (res?.products?.length) {
          this.newArrivals.set(res.products);
        }
      },
      error: () => {}
    });

    this.productService.getCategories().subscribe({
      next: (res) => {
        if (res?.categories?.length) {
          this.categories.set(res.categories);
        }
      },
      error: () => {}
    });
  }
}
