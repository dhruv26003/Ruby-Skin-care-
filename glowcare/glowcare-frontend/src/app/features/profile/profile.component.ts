import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { Order } from '../../core/models/order.model';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="profile-page">
      <section class="profile-hero architectural-grid">
        <div class="glow-orb"></div>
        <div class="container relative z-10">
          <span class="hero-sub">[ CLIENT SANCTUARY · SECURE PORTAL ]</span>
          <h1>My Botanical Account</h1>
          <p>Manage your delivery rituals, view archival orders, and track active dispatches.</p>
        </div>
      </section>

      <div class="container section-padding">
        @if (authService.currentUser(); as user) {
          <div class="profile-layout">
            <!-- Left Sidebar Navigation -->
            <aside class="profile-sidebar">
              <div class="user-card-header">
                <div class="avatar-circle">
                  {{ user.name.charAt(0).toUpperCase() }}
                </div>
                <h3>{{ user.name }}</h3>
                <span class="user-email">{{ user.email }}</span>
                <span class="role-pill">{{ user.role | uppercase }}</span>
              </div>

              <div class="sidebar-menu">
                <button
                  class="menu-btn"
                  [class.active]="activeTab() === 'orders'"
                  (click)="setTab('orders')"
                >
                  <span class="menu-icon">📦</span>
                  <span>My Orders ({{ orders().length }})</span>
                </button>
                <button
                  class="menu-btn"
                  [class.active]="activeTab() === 'details'"
                  (click)="setTab('details')"
                >
                  <span class="menu-icon">👤</span>
                  <span>Account Details</span>
                </button>
                <a routerLink="/wishlist" class="menu-btn link-btn">
                  <span class="menu-icon">🤍</span>
                  <span>Saved Wishlist</span>
                </a>
                @if (authService.isAdmin()) {
                  <a routerLink="/admin" class="menu-btn admin-menu-btn">
                    <span class="menu-icon">⚙️</span>
                    <span>Admin Dashboard</span>
                  </a>
                }
                <button class="menu-btn logout-menu-btn" (click)="logout()">
                  <span class="menu-icon">🚪</span>
                  <span>Sign Out</span>
                </button>
              </div>
            </aside>

            <!-- Right Main Content Panel -->
            <main class="profile-main-panel">
              <!-- TAB 1: ORDERS -->
              @if (activeTab() === 'orders') {
                <div class="panel-card">
                  <div class="panel-header">
                    <h2>Order History</h2>
                    <span class="order-count-badge">{{ orders().length }} Archived Orders</span>
                  </div>

                  @if (isLoadingOrders()) {
                    <div class="loading-state">Loading your order history...</div>
                  } @else if (orders().length > 0) {
                    <div class="orders-list">
                      @for (order of orders(); track order._id || order.id || order.orderNumber) {
                        <div class="order-card">
                          <div class="order-top-bar">
                            <div>
                              <span class="order-id-label">Order Ref:</span>
                              <strong class="order-id">{{ order.orderNumber }}</strong>
                              <span class="order-date">• {{ order.createdAt | date:'mediumDate' }}</span>
                            </div>
                            <span class="badge badge-status" [ngClass]="order.orderStatus.toLowerCase()">
                              {{ order.orderStatus }}
                            </span>
                          </div>

                          <div class="order-items-grid">
                            @for (item of order.items; track item.name) {
                              <div class="o-item">
                                <img [src]="item.image" [alt]="item.name" class="o-thumb" />
                                <div class="o-meta">
                                  <h4>{{ item.name }}</h4>
                                  <span>Qty: {{ item.quantity }} • ₹{{ item.price.toFixed(0) }}</span>
                                </div>
                              </div>
                            }
                          </div>

                          <div class="order-bottom-bar">
                            <div class="delivery-status">
                              @if (order.trackingNumber) {
                                <span>Tracking: <code>{{ order.trackingNumber }}</code></span>
                              } @else {
                                <span>Conscious Botanical Delivery</span>
                              }
                            </div>
                            <div class="order-total-sum">
                              <span>Total:</span>
                              <strong>₹{{ order.total.toFixed(0) }}</strong>
                            </div>
                          </div>
                        </div>
                      }
                    </div>
                  } @else {
                    <div class="empty-orders">
                      <p>You haven't placed any skincare orders yet.</p>
                      <a routerLink="/products" class="btn btn-primary btn-sm">Explore Collection</a>
                    </div>
                  }
                </div>
              }

              <!-- TAB 2: ACCOUNT DETAILS -->
              @if (activeTab() === 'details') {
                <div class="panel-card">
                  <div class="panel-header">
                    <h2>Account Information</h2>
                  </div>

                  <form (submit)="onSaveProfile($event)" class="profile-edit-form">
                    <div class="form-row">
                      <div class="form-group flex-1">
                        <label class="form-label">Full Name</label>
                        <input
                          type="text"
                          [(ngModel)]="editName"
                          name="editName"
                          class="form-control"
                          required
                        />
                      </div>
                      <div class="form-group flex-1">
                        <label class="form-label">Email Address (Read-only)</label>
                        <input
                          type="email"
                          [value]="user.email"
                          class="form-control"
                          readonly
                          disabled
                        />
                      </div>
                    </div>

                    <div class="form-group">
                      <label class="form-label">Contact Phone</label>
                      <input
                        type="tel"
                        [(ngModel)]="editPhone"
                        name="editPhone"
                        class="form-control"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <h3 class="mt-4 mb-3">Primary Delivery Address</h3>
                    <div class="form-group">
                      <label class="form-label">Street Address</label>
                      <input
                        type="text"
                        [(ngModel)]="editStreet"
                        name="editStreet"
                        class="form-control"
                        placeholder="42, Marine Drive, Nariman Point"
                      />
                    </div>

                    <div class="form-row">
                      <div class="form-group flex-1">
                        <label class="form-label">City</label>
                        <input
                          type="text"
                          [(ngModel)]="editCity"
                          name="editCity"
                          class="form-control"
                          placeholder="Mumbai"
                        />
                      </div>
                      <div class="form-group flex-1">
                        <label class="form-label">State</label>
                        <input
                          type="text"
                          [(ngModel)]="editState"
                          name="editState"
                          class="form-control"
                          placeholder="Maharashtra"
                        />
                      </div>
                      <div class="form-group flex-1">
                        <label class="form-label">Postal Code</label>
                        <input
                          type="text"
                          [(ngModel)]="editPostal"
                          name="editPostal"
                          class="form-control"
                          placeholder="400021"
                        />
                      </div>
                    </div>

                    <button type="submit" class="btn btn-primary mt-3" [disabled]="isSavingProfile">
                      {{ isSavingProfile ? 'Saving Changes...' : 'Save Profile Details' }}
                    </button>
                  </form>
                </div>
              }
            </main>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .profile-page {
      background: var(--color-soft-white, #E8E7DF);
      min-height: 85vh;
    }

    .profile-hero {
      position: relative;
      background: #E8E7DF;
      padding: 4.5rem 0 3.5rem 0;
      text-align: center;
      border-bottom: 1px solid rgba(165, 179, 135, 0.35);
      overflow: hidden;

      .glow-orb {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 500px;
        height: 500px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(165, 179, 135, 0.22) 0%, rgba(232, 231, 223, 0) 70%);
        pointer-events: none;
      }

      .hero-sub {
        font-size: 0.75rem;
        letter-spacing: 0.16em;
        font-weight: 700;
        color: var(--color-deep-olive, #2E3D28);
        display: inline-block;
        padding: 0.35rem 0.9rem;
        border-radius: 999px;
        background: rgba(165, 179, 135, 0.25);
        border: 1px solid var(--color-sage, #A5B387);
        margin-bottom: 0.85rem;
      }

      h1 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: clamp(2.4rem, 4.5vw, 3.4rem);
        font-weight: 500;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 0.75rem;
      }

      p {
        max-width: 600px;
        margin: 0 auto;
        font-size: 1.05rem;
        color: #4A5B44;
      }
    }

    .profile-layout {
      display: grid;
      grid-template-columns: 290px 1fr;
      gap: 3rem;
      align-items: start;
    }

    .profile-sidebar {
      background: rgba(255, 255, 255, 0.75);
      border: 1px solid rgba(165, 179, 135, 0.35);
      border-radius: 24px;
      padding: 2rem 1.5rem;
      backdrop-filter: blur(12px);
      box-shadow: 0 12px 32px rgba(46, 61, 40, 0.05);

      .user-card-header {
        text-align: center;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid rgba(165, 179, 135, 0.25);
        margin-bottom: 1.5rem;

        .avatar-circle {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--color-deep-olive, #2E3D28);
          color: #FAF9F5;
          font-family: var(--font-serif, 'Cormorant Garamond', serif);
          font-size: 2rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 0.85rem auto;
          box-shadow: 0 8px 20px rgba(46, 61, 40, 0.2);
        }

        h3 {
          font-family: var(--font-serif, 'Cormorant Garamond', serif);
          font-size: 1.35rem;
          font-weight: 600;
          color: var(--color-deep-olive, #2E3D28);
          margin-bottom: 0.2rem;
        }

        .user-email {
          font-size: 0.85rem;
          color: #5B6B55;
          display: block;
          margin-bottom: 0.65rem;
        }

        .role-pill {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 0.25rem 0.7rem;
          border-radius: 9999px;
          background: rgba(165, 179, 135, 0.25);
          color: var(--color-deep-olive, #2E3D28);
          border: 1px solid var(--color-sage, #A5B387);
        }
      }

      .sidebar-menu {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;

        .menu-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1.15rem;
          border-radius: 14px;
          background: none;
          border: none;
          text-align: left;
          font-size: 0.925rem;
          font-weight: 500;
          color: var(--color-deep-olive, #2E3D28);
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            background: rgba(165, 179, 135, 0.18);
            color: var(--color-deep-olive, #2E3D28);
          }

          &.active {
            background: var(--color-deep-olive, #2E3D28);
            color: #FAF9F5;
            font-weight: 600;
          }

          &.admin-menu-btn {
            color: var(--color-deep-olive, #2E3D28);
            font-weight: 600;
          }

          &.logout-menu-btn {
            color: #a84242;
            margin-top: 0.5rem;
            border-top: 1px solid rgba(165, 179, 135, 0.25);
            padding-top: 1rem;

            &:hover {
              background: rgba(168, 66, 66, 0.08);
            }
          }
        }
      }
    }

    .panel-card {
      background: rgba(255, 255, 255, 0.75);
      border: 1px solid rgba(165, 179, 135, 0.35);
      border-radius: 24px;
      padding: 2.5rem;
      backdrop-filter: blur(12px);
      box-shadow: 0 12px 32px rgba(46, 61, 40, 0.05);

      .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgba(165, 179, 135, 0.25);

        h2 {
          font-family: var(--font-serif, 'Cormorant Garamond', serif);
          font-size: 1.85rem;
          font-weight: 600;
          color: var(--color-deep-olive, #2E3D28);
        }

        .order-count-badge {
          font-size: 0.85rem;
          color: #5B6B55;
          font-weight: 500;
        }
      }

      h3 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: 1.35rem;
        color: var(--color-deep-olive, #2E3D28);
      }
    }

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;

      .order-card {
        background: rgba(255, 255, 255, 0.65);
        border: 1px solid rgba(165, 179, 135, 0.35);
        border-radius: 18px;
        padding: 1.5rem;
        transition: all 0.2s ease;

        &:hover {
          border-color: var(--color-sage, #A5B387);
          box-shadow: 0 6px 18px rgba(46, 61, 40, 0.06);
        }

        .order-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(165, 179, 135, 0.2);
          margin-bottom: 1.25rem;

          .order-id-label { font-size: 0.8rem; color: #5B6B55; margin-right: 0.35rem; }
          .order-id { font-size: 0.95rem; color: var(--color-deep-olive, #2E3D28); }
          .order-date { font-size: 0.8rem; color: #5B6B55; margin-left: 0.5rem; }
        }

        .order-items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1rem;
          margin-bottom: 1.25rem;

          .o-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;

            .o-thumb {
              width: 52px;
              height: 52px;
              border-radius: 10px;
              object-fit: cover;
              background: #FAF9F5;
              border: 1px solid rgba(165, 179, 135, 0.25);
            }

            .o-meta {
              h4 { font-size: 0.9rem; font-weight: 600; color: var(--color-deep-olive, #2E3D28); margin-bottom: 0.15rem; }
              span { font-size: 0.78rem; color: #5B6B55; }
            }
          }
        }

        .order-bottom-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(165, 179, 135, 0.2);
          font-size: 0.85rem;

          code {
            background: rgba(165, 179, 135, 0.2);
            color: var(--color-deep-olive, #2E3D28);
            padding: 0.25rem 0.5rem;
            border-radius: 6px;
            font-size: 0.825rem;
          }

          .order-total-sum {
            font-size: 1.15rem;
            color: #4A5B44;
            strong {
              font-family: var(--font-serif, 'Cormorant Garamond', serif);
              color: var(--color-deep-olive, #2E3D28);
              font-size: 1.3rem;
              margin-left: 0.35rem;
            }
          }
        }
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

      &:disabled {
        background: rgba(232, 231, 223, 0.5);
        color: #7A8B74;
        cursor: not-allowed;
      }
    }

    .form-row {
      display: flex;
      gap: 1.25rem;
      .flex-1 { flex: 1; }
    }

    .empty-orders {
      text-align: center;
      padding: 3rem 1.5rem;
      p { margin-bottom: 1.25rem; color: #4A5B44; }
    }

    @media (max-width: 992px) {
      .profile-layout { grid-template-columns: 1fr; }
    }

    @media (max-width: 600px) {
      .profile-sidebar, .panel-card {
        padding: 1.5rem 1rem;
      }

      .panel-card .panel-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }

      .orders-list .order-card {
        padding: 1rem;

        .order-top-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.35rem;

          .order-date {
            margin-left: 0;
          }
        }

        .order-bottom-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 0.75rem;

          .order-total-sum {
            width: 100%;
            display: flex;
            justify-content: space-between;
          }
        }
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  public readonly authService = inject(AuthService);
  private readonly orderService = inject(OrderService);
  private readonly toast = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  public readonly orders = signal<Order[]>([]);
  public readonly isLoadingOrders = signal<boolean>(true);
  public readonly activeTab = signal<'orders' | 'details'>('orders');

  public editName: string = '';
  public editPhone: string = '';
  public editStreet: string = '';
  public editCity: string = '';
  public editState: string = '';
  public editPostal: string = '';
  public isSavingProfile: boolean = false;

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) {
      this.editName = user.name || '';
      this.editPhone = user.phone || '';
      const addr = user.addresses?.[0];
      if (addr) {
        this.editStreet = addr.street || '';
        this.editCity = addr.city || '';
        this.editState = addr.state || '';
        this.editPostal = addr.postalCode || '';
      }
    }

    this.route.queryParams.subscribe((params) => {
      if (params['tab'] === 'details') {
        this.activeTab.set('details');
      } else {
        this.activeTab.set('orders');
      }
    });

    this.loadOrders();
  }

  public setTab(tab: 'orders' | 'details'): void {
    this.activeTab.set(tab);
  }

  private loadOrders(): void {
    this.isLoadingOrders.set(true);
    this.orderService.getMyOrders().subscribe({
      next: (res) => {
        this.orders.set(res.orders);
        this.isLoadingOrders.set(false);
      },
      error: () => {
        this.isLoadingOrders.set(false);
      }
    });
  }

  public onSaveProfile(e: Event): void {
    e.preventDefault();
    this.isSavingProfile = true;

    const payload: Partial<User> = {
      name: this.editName,
      phone: this.editPhone,
      addresses: [
        {
          street: this.editStreet,
          city: this.editCity,
          state: this.editState,
          postalCode: this.editPostal,
          country: 'United States',
          isDefault: true
        }
      ]
    };

    this.authService.updateProfile(payload).subscribe({
      next: () => {
        this.isSavingProfile = false;
      },
      error: () => {
        this.isSavingProfile = false;
      }
    });
  }

  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
