import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order.model';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="confirmation-page">
      <div class="container section-padding">
        @if (isLoading()) {
          <div class="loading-state">
            <p>Retrieving your order confirmation details...</p>
          </div>
        } @else if (order()) {
          <div class="confirmation-card">
            <!-- Success Header -->
            <div class="success-banner">
              <div class="check-circle">✓</div>
              <span class="conf-sub">ORDER CONFIRMED</span>
              <h1>Thank You for Your Order!</h1>
              <p class="order-subtext">
                Your botanical skincare package is now being gently prepared in our clean facility. A confirmation receipt has been generated.
              </p>
              <div class="order-number-badge">
                <span>Order Reference: <strong>{{ order()!.orderNumber }}</strong></span>
              </div>
            </div>

            <!-- Estimated Dispatch -->
            <div class="delivery-estimate-bar">
              <div class="est-item">
                <span class="est-icon">📦</span>
                <div>
                  <strong>Estimated Dispatch</strong>
                  <p>Within 24 business hours</p>
                </div>
              </div>
              <div class="est-item">
                <span class="est-icon">🚚</span>
                <div>
                  <strong>Estimated Delivery</strong>
                  <p>2 - 4 business days</p>
                </div>
              </div>
              <div class="est-item">
                <span class="est-icon">💳</span>
                <div>
                  <strong>Payment Status</strong>
                  <p class="text-success">Verified ({{ order()!.paymentMethod }})</p>
                </div>
              </div>
            </div>

            <!-- Order Details Grid -->
            <div class="order-info-grid">
              <!-- Left: Items Breakdown -->
              <div class="items-summary-col">
                <h3>Ordered Formulations</h3>
                <div class="items-list">
                  @for (item of order()!.items; track item.name) {
                    <div class="order-item-row">
                      <img [src]="item.image" [alt]="item.name" class="item-img" />
                      <div class="item-details">
                        <h4>{{ item.name }}</h4>
                        <span class="item-size">{{ item.size || 'Standard Size' }} • Qty: {{ item.quantity }}</span>
                      </div>
                      <span class="item-price">₹{{ (item.price * item.quantity).toFixed(0) }}</span>
                    </div>
                  }
                </div>
              </div>

              <!-- Right: Address & Totals -->
              <div class="shipping-summary-col">
                <h3>Delivery Address</h3>
                <div class="address-box">
                  <strong>{{ order()!.shippingAddress.fullName }}</strong>
                  <p>{{ order()!.shippingAddress.street }}</p>
                  <p>{{ order()!.shippingAddress.city }}, {{ order()!.shippingAddress.state }} {{ order()!.shippingAddress.postalCode }}</p>
                  <p>{{ order()!.shippingAddress.country }}</p>
                  <p class="mt-2">Phone: {{ order()!.shippingAddress.phone }}</p>
                </div>

                <h3 class="mt-4">Payment Summary</h3>
                <div class="pricing-box">
                  <div class="p-line">
                    <span>Subtotal:</span>
                    <span>₹{{ order()!.subtotal.toFixed(0) }}</span>
                  </div>
                  @if (order()!.discount > 0) {
                    <div class="p-line discount">
                      <span>Discount ({{ order()!.couponCode }}):</span>
                      <span>-₹{{ order()!.discount.toFixed(0) }}</span>
                    </div>
                  }
                  <div class="p-line">
                    <span>Shipping:</span>
                    <span>
                      @if (order()!.shippingFee === 0) {
                        <strong class="text-success">FREE</strong>
                      } @else {
                        ₹{{ order()!.shippingFee.toFixed(0) }}
                      }
                    </span>
                  </div>
                  <div class="p-line grand-total">
                    <span>Total Paid:</span>
                    <span>₹{{ order()!.total.toFixed(0) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Footer Actions -->
            <div class="confirmation-actions">
              <a routerLink="/products" class="btn btn-primary btn-lg">Continue Shopping</a>
              <a routerLink="/profile" [queryParams]="{tab: 'orders'}" class="btn btn-secondary btn-lg">View in My Orders</a>
            </div>
          </div>
        } @else {
          <div class="not-found-state">
            <h2>Order Not Found</h2>
            <p>We could not locate this order reference. Please check your order history.</p>
            <a routerLink="/products" class="btn btn-primary">Return to Shop</a>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .confirmation-page {
      background: var(--color-soft-white, #E8E7DF);
      min-height: 85vh;
      position: relative;
      padding: 3rem 0 5rem 0;
    }

    .confirmation-card {
      background: rgba(255, 255, 255, 0.8);
      border: 1px solid rgba(165, 179, 135, 0.4);
      border-radius: 28px;
      padding: clamp(2.25rem, 5vw, 4rem);
      max-width: 900px;
      margin: 0 auto;
      box-shadow: 0 20px 48px rgba(46, 61, 40, 0.08);
      backdrop-filter: blur(14px);
    }

    .success-banner {
      text-align: center;
      margin-bottom: 2.5rem;

      .check-circle {
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background-color: var(--color-deep-olive, #2E3D28);
        color: #FAF9F5;
        font-size: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1.25rem auto;
        box-shadow: 0 10px 24px rgba(46, 61, 40, 0.25);
      }

      .conf-sub {
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: var(--color-deep-olive, #2E3D28);
        display: inline-block;
        padding: 0.35rem 0.9rem;
        border-radius: 999px;
        background: rgba(165, 179, 135, 0.25);
        border: 1px solid var(--color-sage, #A5B387);
        margin-bottom: 0.75rem;
      }

      h1 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        margin-bottom: 0.75rem;
        font-size: clamp(2rem, 4vw, 2.8rem);
        color: var(--color-deep-olive, #2E3D28);
        font-weight: 500;
      }
      .order-subtext {
        max-width: 580px;
        margin: 0 auto 1.5rem auto;
        font-size: 1.05rem;
        color: #4A5B44;
        line-height: 1.6;
      }

      .order-number-badge {
        display: inline-block;
        padding: 0.6rem 1.6rem;
        background: rgba(165, 179, 135, 0.15);
        border: 1px dashed var(--color-sage, #A5B387);
        border-radius: 9999px;
        font-size: 0.95rem;
        color: var(--color-deep-olive, #2E3D28);

        strong {
          font-weight: 700;
          color: var(--color-deep-olive, #2E3D28);
        }
      }
    }

    .delivery-estimate-bar {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      background: rgba(165, 179, 135, 0.15);
      border: 1px solid rgba(165, 179, 135, 0.3);
      border-radius: 18px;
      padding: 1.5rem;
      margin-bottom: 3rem;

      .est-item {
        display: flex;
        align-items: center;
        gap: 0.85rem;

        .est-icon { font-size: 1.6rem; }
        strong { font-size: 0.9rem; color: var(--color-deep-olive, #2E3D28); display: block; }
        p { font-size: 0.85rem; margin: 0; color: #4A5B44; }
        .text-success { color: var(--color-deep-olive, #2E3D28); font-weight: 700; }
      }
    }

    .order-info-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 3rem;
      margin-bottom: 3rem;

      h3 {
        font-family: var(--font-serif, 'Cormorant Garamond', serif);
        font-size: 1.45rem;
        font-weight: 600;
        color: var(--color-deep-olive, #2E3D28);
        margin-bottom: 1.25rem;
      }
    }

    .items-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;

      .order-item-row {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgba(165, 179, 135, 0.25);

        .item-img {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          object-fit: cover;
          background: #FAF9F5;
          border: 1px solid rgba(165, 179, 135, 0.3);
        }

        .item-details {
          flex: 1;
          h4 {
            font-size: 0.95rem;
            font-weight: 600;
            color: var(--color-deep-olive, #2E3D28);
            margin-bottom: 0.2rem;
          }
          .item-size { font-size: 0.8rem; color: #5B6B55; }
        }

        .item-price {
          font-family: var(--font-serif, 'Cormorant Garamond', serif);
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--color-deep-olive, #2E3D28);
        }
      }
    }

    .address-box, .pricing-box {
      background: rgba(255, 255, 255, 0.65);
      border: 1px solid rgba(165, 179, 135, 0.3);
      border-radius: 16px;
      padding: 1.35rem;
      font-size: 0.9rem;

      strong {
        color: var(--color-deep-olive, #2E3D28);
        font-size: 0.95rem;
      }

      p { margin: 0; line-height: 1.5; color: #4A5B44; }
      .mt-2 { margin-top: 0.5rem; }
    }

    .pricing-box {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;

      .p-line {
        display: flex;
        justify-content: space-between;
        color: #4A5B44;

        &.discount { color: #a84242; font-weight: 600; }
        .text-success { color: var(--color-deep-olive, #2E3D28); font-weight: 700; }

        &.grand-total {
          border-top: 1px solid rgba(165, 179, 135, 0.35);
          padding-top: 0.85rem;
          font-family: var(--font-serif, 'Cormorant Garamond', serif);
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--color-deep-olive, #2E3D28);
        }
      }
    }

    .confirmation-actions {
      display: flex;
      justify-content: center;
      gap: 1.25rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(165, 179, 135, 0.25);
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .delivery-estimate-bar { grid-template-columns: 1fr; gap: 1rem; }
      .order-info-grid { grid-template-columns: 1fr; gap: 2rem; }
    }
  `]
})
export class OrderConfirmationComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);

  public readonly order = signal<Order | null>(null);
  public readonly isLoading = signal<boolean>(true);

  ngOnInit(): void {
    const orderNumber = this.route.snapshot.paramMap.get('orderNumber');
    if (orderNumber) {
      this.orderService.getOrderById(orderNumber).subscribe({
        next: (res) => {
          this.order.set(res.order);
          this.isLoading.set(false);
        },
        error: () => {
          this.isLoading.set(false);
        }
      });
    } else {
      this.isLoading.set(false);
    }
  }
}
