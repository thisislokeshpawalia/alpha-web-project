import { MapPin, Phone, Mail, Send } from 'lucide-react';
import './Contact.css';

export function Contact() {
  return (
    <div className="contact-page bg-surface section-py">
      <div className="container">
        <div className="page-header-text">
          <h1 className="page-title text-center">Contact Us</h1>
          <p className="page-subtitle text-center">We're here to help you plan your perfect stay.</p>
        </div>

        <div className="contact-layout">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-card card">
              <h3 className="info-title">Get in Touch</h3>
              <p className="info-desc">Our dedicated team is available 24/7 to assist you with any inquiries or requests.</p>
              
              <ul className="info-list">
                <li>
                  <div className="info-icon"><MapPin size={24} /></div>
                  <div className="info-text">
                    <strong>Address</strong>
                    <span>123 Luxury Ave, Resort City, RC 12345</span>
                  </div>
                </li>
                <li>
                  <div className="info-icon"><Phone size={24} /></div>
                  <div className="info-text">
                    <strong>Phone</strong>
                    <span>+1 (555) 123-4567</span>
                  </div>
                </li>
                <li>
                  <div className="info-icon"><Mail size={24} /></div>
                  <div className="info-text">
                    <strong>Email</strong>
                    <span>info@luxestay.com</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <div className="form-card card">
              <h3>Send us a Message</h3>
              <form className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input type="text" className="form-input" placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input type="text" className="form-input" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-input" placeholder="john@example.com" />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-input" placeholder="How can we help you?" />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-input" rows={5} placeholder="Write your message here..."></textarea>
                </div>

                <button type="button" className="btn btn-primary w-full">
                  <Send size={18} style={{ marginRight: '8px' }} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
