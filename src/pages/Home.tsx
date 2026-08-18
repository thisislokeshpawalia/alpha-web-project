import { Calendar, Users, Search, Wifi, Coffee, Wind, MapPin } from 'lucide-react';
import './Home.css';

export function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">Experience Unmatched Luxury</h1>
          <p className="hero-subtitle">Discover a world of comfort, elegance, and impeccable service at LuxeStay.</p>
        </div>
      </section>

      {/* Booking Search Bar */}
      <section className="search-bar-section">
        <div className="container">
          <div className="search-bar-card">
            <div className="search-field">
              <label className="form-label">Check In</label>
              <div className="input-with-icon">
                <Calendar size={18} />
                <input type="date" className="form-input" />
              </div>
            </div>
            <div className="search-field">
              <label className="form-label">Check Out</label>
              <div className="input-with-icon">
                <Calendar size={18} />
                <input type="date" className="form-input" />
              </div>
            </div>
            <div className="search-field">
              <label className="form-label">Guests</label>
              <div className="input-with-icon">
                <Users size={18} />
                <select className="form-input">
                  <option>1 Adult, 0 Children</option>
                  <option>2 Adults, 0 Children</option>
                  <option>2 Adults, 1 Child</option>
                  <option>2 Adults, 2 Children</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary search-btn">
              <Search size={18} />
              Check Availability
            </button>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="section-py bg-surface">
        <div className="container">
          <h2 className="section-title">Featured Rooms</h2>
          <div className="rooms-grid">
            {/* Room 1 */}
            <div className="room-card card">
              <div className="room-image-wrap">
                <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800" alt="Deluxe Ocean View" className="room-image" />
                <div className="room-price">
                  <span className="price">$250</span> / night
                </div>
              </div>
              <div className="room-content">
                <h3 className="room-title">Deluxe Ocean View</h3>
                <p className="room-desc">Spacious room with a king-size bed and a private balcony overlooking the ocean.</p>
                <div className="room-amenities-mini">
                  <span title="Free Wi-Fi"><Wifi size={16} /></span>
                  <span title="Air Conditioning"><Wind size={16} /></span>
                  <span title="Breakfast Included"><Coffee size={16} /></span>
                </div>
                <button className="btn btn-outline room-book-btn">Book Now</button>
              </div>
            </div>
            {/* Room 2 */}
            <div className="room-card card">
              <div className="room-image-wrap">
                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800" alt="Executive Suite" className="room-image" />
                <div className="room-price">
                  <span className="price">$450</span> / night
                </div>
              </div>
              <div className="room-content">
                <h3 className="room-title">Executive Suite</h3>
                <p className="room-desc">Luxury suite featuring a separate living area, premium furnishings, and city views.</p>
                <div className="room-amenities-mini">
                  <span title="Free Wi-Fi"><Wifi size={16} /></span>
                  <span title="Air Conditioning"><Wind size={16} /></span>
                  <span title="Breakfast Included"><Coffee size={16} /></span>
                </div>
                <button className="btn btn-outline room-book-btn">Book Now</button>
              </div>
            </div>
            {/* Room 3 */}
            <div className="room-card card">
              <div className="room-image-wrap">
                <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800" alt="Presidential Villa" className="room-image" />
                <div className="room-price">
                  <span className="price">$850</span> / night
                </div>
              </div>
              <div className="room-content">
                <h3 className="room-title">Presidential Villa</h3>
                <p className="room-desc">Our most exclusive accommodation with a private pool and panoramic views.</p>
                <div className="room-amenities-mini">
                  <span title="Free Wi-Fi"><Wifi size={16} /></span>
                  <span title="Air Conditioning"><Wind size={16} /></span>
                  <span title="Breakfast Included"><Coffee size={16} /></span>
                </div>
                <button className="btn btn-outline room-book-btn">Book Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Amenities */}
      <section className="section-py amenities-section">
        <div className="container">
          <div className="amenities-grid">
            <div className="amenities-content">
              <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 var(--space-6) 0' }}>World-Class Amenities</h2>
              <p className="amenities-desc">
                We provide a comprehensive range of facilities to ensure your stay is as comfortable and enjoyable as possible.
              </p>
              <ul className="amenities-list">
                <li><Wifi className="amenity-icon" /> High-Speed Wi-Fi</li>
                <li><Coffee className="amenity-icon" /> Gourmet Restaurant</li>
                <li><Users className="amenity-icon" /> Spa & Wellness Center</li>
                <li><Wind className="amenity-icon" /> Fully Equipped Gym</li>
                <li><MapPin className="amenity-icon" /> Prime Location</li>
              </ul>
            </div>
            <div className="amenities-image-grid">
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800" alt="Spa" className="img-main" />
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800" alt="Gym" className="img-sub" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
