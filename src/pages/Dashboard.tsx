import { useState } from 'react';
import { User, Calendar, Settings, LogOut, Edit2 } from 'lucide-react';
import './Dashboard.css';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  return (
    <div className="dashboard-page section-py bg-surface">
      <div className="container">
        <div className="dashboard-layout">
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <div className="card sidebar-card">
              <div className="user-profile-summary">
                <div className="avatar">
                  <User size={32} />
                </div>
                <h3>John Doe</h3>
                <p>john@example.com</p>
              </div>
              <nav className="dashboard-nav">
                <button 
                  className={`nav-btn ${activeTab === 'bookings' ? 'active' : ''}`}
                  onClick={() => setActiveTab('bookings')}
                >
                  <Calendar size={18} /> My Bookings
                </button>
                <button 
                  className={`nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <Settings size={18} /> Profile Settings
                </button>
                <button className="nav-btn text-error">
                  <LogOut size={18} /> Sign Out
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="dashboard-main">
            {activeTab === 'bookings' && (
              <div className="dashboard-section">
                <h2 className="section-title text-left">My Bookings</h2>
                
                <div className="bookings-list">
                  {/* Upcoming Booking */}
                  <div className="card booking-item-card">
                    <div className="booking-status upcoming">Upcoming</div>
                    <div className="booking-item-content">
                      <div className="booking-image">
                        <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=300" alt="Room" />
                      </div>
                      <div className="booking-details">
                        <div className="flex-between">
                          <h3>Deluxe Ocean View</h3>
                          <span className="booking-id">#LX-982451</span>
                        </div>
                        <div className="booking-dates">
                          <span>Oct 15, 2026</span> - <span>Oct 18, 2026</span>
                        </div>
                        <div className="booking-actions">
                          <button className="btn btn-outline btn-sm">View Details</button>
                          <button className="btn btn-outline btn-sm text-error" style={{ borderColor: 'var(--color-error)'}}>Cancel</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Past Booking */}
                  <div className="card booking-item-card past-booking">
                    <div className="booking-status completed">Completed</div>
                    <div className="booking-item-content">
                      <div className="booking-image">
                        <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=300" alt="Room" />
                      </div>
                      <div className="booking-details">
                        <div className="flex-between">
                          <h3>Executive Suite</h3>
                          <span className="booking-id">#LX-745120</span>
                        </div>
                        <div className="booking-dates">
                          <span>Jan 10, 2026</span> - <span>Jan 12, 2026</span>
                        </div>
                        <div className="booking-actions">
                          <button className="btn btn-primary btn-sm">Write Review</button>
                          <button className="btn btn-outline btn-sm">Download Invoice</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="dashboard-section">
                <h2 className="section-title text-left">Profile Settings</h2>
                <div className="card profile-card">
                  <div className="profile-header flex-between">
                    <h3>Personal Information</h3>
                    <button className="btn btn-outline btn-sm"><Edit2 size={16} className="mr-2"/> Edit</button>
                  </div>
                  <div className="profile-grid">
                    <div className="info-group">
                      <span className="info-label">Full Name</span>
                      <span className="info-value">John Doe</span>
                    </div>
                    <div className="info-group">
                      <span className="info-label">Email Address</span>
                      <span className="info-value">john@example.com</span>
                    </div>
                    <div className="info-group">
                      <span className="info-label">Phone Number</span>
                      <span className="info-value">+1 (555) 123-4567</span>
                    </div>
                  </div>

                  <hr className="divider" />

                  <div className="profile-header">
                    <h3>Change Password</h3>
                  </div>
                  <form className="password-form form-grid">
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input type="password" className="form-input" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input type="password" className="form-input" />
                    </div>
                    <div className="form-group full-width">
                      <button className="btn btn-primary">Update Password</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
