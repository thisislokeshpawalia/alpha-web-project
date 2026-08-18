import { Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import './Auth.css';

export function Login() {
  return (
    <div className="auth-page section-py">
      <div className="container">
        <div className="auth-card card">
          <div className="auth-header text-center">
            <h1 className="page-title">Welcome Back</h1>
            <p className="page-subtitle text-muted">Sign in to manage your bookings and access exclusive offers.</p>
          </div>

          <form className="auth-form mt-8">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} />
                <input type="email" className="form-input" placeholder="john@example.com" required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} />
                <input type="password" className="form-input" placeholder="••••••••" required />
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-6">
              Sign In
            </button>
          </form>

          <div className="auth-footer text-center mt-6">
            <p>Don't have an account? <Link to="/auth/register" className="text-primary font-bold">Register here</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
