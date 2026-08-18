import { Link } from 'react-router-dom';
import { CreditCard, CheckCircle2, ShieldCheck, Tag } from 'lucide-react';
import './Booking.css';

export function Booking() {
  return (
    <div className="booking-page bg-surface section-py">
      <div className="container">
        <h1 className="page-title text-center mb-8">Complete Your Booking</h1>
        
        <div className="booking-layout">
          {/* Main Form Area */}
          <div className="booking-main">
            <div className="card booking-card mb-6">
              <div className="card-header">
                <h2>1. Guest Information</h2>
              </div>
              <div className="card-body form-grid">
                <div className="form-group">
                  <label className="form-label">First Name *</label>
                  <input type="text" className="form-input" placeholder="John" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name *</label>
                  <input type="text" className="form-input" placeholder="Doe" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input type="email" className="form-input" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input type="tel" className="form-input" placeholder="+1 (555) 000-0000" required />
                </div>
              </div>
            </div>

            <div className="card booking-card mb-6">
              <div className="card-header">
                <h2>2. Special Requests</h2>
              </div>
              <div className="card-body">
                <p className="text-muted mb-4">Special requests cannot be guaranteed, but we will do our best to meet your needs.</p>
                <div className="form-group">
                  <label className="form-label">Additional Comments</label>
                  <textarea className="form-input" rows={4} placeholder="e.g. Early check-in, dietary requirements..."></textarea>
                </div>
              </div>
            </div>

            <div className="card booking-card">
              <div className="card-header">
                <h2>3. Payment Method</h2>
                <div className="secure-badge"><ShieldCheck size={18} /> Secure Payment</div>
              </div>
              <div className="card-body">
                <div className="payment-options">
                  <label className="payment-option active">
                    <input type="radio" name="payment" defaultChecked />
                    <span>Credit / Debit Card</span>
                    <CreditCard size={20} />
                  </label>
                  <label className="payment-option">
                    <input type="radio" name="payment" />
                    <span>PayPal</span>
                  </label>
                </div>

                <div className="form-grid mt-4">
                  <div className="form-group full-width">
                    <label className="form-label">Card Number *</label>
                    <input type="text" className="form-input" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Expiry Date *</label>
                    <input type="text" className="form-input" placeholder="MM/YY" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVC *</label>
                    <input type="text" className="form-input" placeholder="123" />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Cardholder Name *</label>
                    <input type="text" className="form-input" placeholder="JOHN DOE" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Summary */}
          <aside className="booking-sidebar">
            <div className="card summary-card sticky">
              <div className="summary-header">
                <h3>Booking Summary</h3>
              </div>
              <div className="summary-body">
                <div className="summary-room">
                  <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=300" alt="Room" />
                  <div className="room-info">
                    <h4>Deluxe Ocean View</h4>
                    <span>1 King Bed • 2 Guests</span>
                  </div>
                </div>

                <div className="summary-dates">
                  <div className="date-box">
                    <span>Check-in</span>
                    <strong>Oct 15, 2026</strong>
                    <span>15:00</span>
                  </div>
                  <div className="date-box">
                    <span>Check-out</span>
                    <strong>Oct 18, 2026</strong>
                    <span>11:00</span>
                  </div>
                </div>

                <div className="summary-pricing">
                  <div className="price-row">
                    <span>$250 x 3 nights</span>
                    <span>$750.00</span>
                  </div>
                  <div className="price-row text-success">
                    <span>Discount (10%)</span>
                    <span>-$75.00</span>
                  </div>
                  <div className="price-row">
                    <span>Taxes & Fees (15%)</span>
                    <span>$101.25</span>
                  </div>
                  <div className="price-total">
                    <span>Total Amount</span>
                    <span>$776.25</span>
                  </div>
                </div>

                <div className="coupon-box mt-4">
                  <div className="input-with-icon">
                    <Tag size={16} />
                    <input type="text" className="form-input" placeholder="Promo Code" />
                  </div>
                  <button className="btn btn-outline">Apply</button>
                </div>

                <Link to="/confirmation" className="btn btn-primary w-full mt-6 confirm-btn">
                  <CheckCircle2 size={20} className="mr-2" />
                  Confirm & Pay
                </Link>
                <p className="text-center text-muted mt-4 text-sm">
                  By clicking confirm, you agree to our Terms & Conditions and Privacy Policy.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
