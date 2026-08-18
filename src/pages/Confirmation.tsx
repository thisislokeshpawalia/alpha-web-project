import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Users, MapPin, Download, ChevronRight } from 'lucide-react';
import './Confirmation.css';

export function Confirmation() {
  return (
    <div className="confirmation-page section-py">
      <div className="container">
        <div className="confirmation-content text-center">
          <div className="success-icon-wrap">
            <CheckCircle size={80} className="text-success" />
          </div>
          <h1 className="page-title mt-6">Booking Confirmed!</h1>
          <p className="page-subtitle mb-8">
            Thank you for choosing LuxeStay. Your reservation is complete. A confirmation email has been sent to your registered address.
          </p>

          <div className="card confirmation-card">
            <div className="confirmation-header">
              <div className="booking-id">
                <span>Booking ID</span>
                <strong>#LX-982451</strong>
              </div>
              <button className="btn btn-outline btn-sm">
                <Download size={16} className="mr-2" />
                Download Invoice
              </button>
            </div>

            <div className="confirmation-body">
              <div className="booking-details-grid">
                <div className="detail-item">
                  <span className="detail-label">Room Type</span>
                  <span className="detail-value">Deluxe Ocean View</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Guest Details</span>
                  <span className="detail-value">John Doe, 1 Adult</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Payment Status</span>
                  <span className="detail-value text-success font-bold">Paid ($776.25)</span>
                </div>
              </div>

              <div className="stay-summary mt-6">
                <div className="stay-date">
                  <Calendar size={20} className="text-primary mr-2" />
                  <div>
                    <span>Check-in</span>
                    <strong>Oct 15, 2026</strong>
                  </div>
                </div>
                <div className="stay-divider"><ChevronRight className="text-muted" /></div>
                <div className="stay-date">
                  <Calendar size={20} className="text-primary mr-2" />
                  <div>
                    <span>Check-out</span>
                    <strong>Oct 18, 2026</strong>
                  </div>
                </div>
              </div>

              <div className="hotel-address mt-6">
                <MapPin size={20} className="text-muted mr-2" />
                <span>123 Luxury Ave, Resort City, RC 12345</span>
              </div>
            </div>
          </div>

          <div className="confirmation-actions mt-8">
            <Link to="/dashboard" className="btn btn-primary">Go to My Bookings</Link>
            <Link to="/" className="btn btn-outline">Return to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
