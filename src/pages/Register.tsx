import { Link } from 'react-router-dom';
import { Mail, Lock, User, Phone } from 'lucide-react';
import './Auth.css';

export function Register() {
  return (
    <div className="auth-page section-py">
      <div className="container">
        <div className="auth-card card">
          <div className="auth-header text-center">
            <h1 className="page-title">Create an Account</h1>
            <p className="page-subtitle text-muted">Join LuxeStay to enjoy member-only perks and faster bookings.</p>
          </div>

          <form className="auth-form mt-8">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input type="text" className="form-input" placeholder="John Doe" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} />
                <input type="email" className="form-input" placeholder="john@example.com" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="input-with-icon">
                <Phone size={18} />
                <input type="tel" className="form-input" placeholder="+1 (555) 000-0000" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} />
                <input type="password" className="form-input" placeholder="••••••••" required />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-6">
              Create Account
            </button>
          </form>

          <div className="auth-footer text-center mt-6">
            <p>Already have an account? <Link to="/auth/login" className="text-primary font-bold">Sign In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
