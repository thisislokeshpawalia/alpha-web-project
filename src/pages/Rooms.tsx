import { Link } from 'react-router-dom';
import { Search, Filter, Wifi, Coffee, Wind, Users, BedDouble } from 'lucide-react';
import './Rooms.css';

// Mock data for rooms
const ROOMS = [
  { id: 1, type: 'Deluxe Ocean View', price: 250, capacity: 2, bed: '1 King Bed', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800' },
  { id: 2, type: 'Executive Suite', price: 450, capacity: 4, bed: '1 King, 1 Sofa Bed', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800' },
  { id: 3, type: 'Presidential Villa', price: 850, capacity: 6, bed: '3 King Beds', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800' },
  { id: 4, type: 'Standard Garden Room', price: 150, capacity: 2, bed: '1 Queen Bed', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800' },
  { id: 5, type: 'Family Connecting Room', price: 350, capacity: 5, bed: '2 Queen Beds, 1 Single', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=800' },
  { id: 6, type: 'Honeymoon Suite', price: 500, capacity: 2, bed: '1 King Bed', image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800' },
];

export function Rooms() {
  return (
    <div className="rooms-page bg-surface">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">Our Rooms & Suites</h1>
          <p className="page-subtitle">Find your perfect sanctuary.</p>
        </div>
      </div>

      <div className="container section-py">
        <div className="rooms-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            <div className="card filters-card">
              <div className="filters-header">
                <h3><Filter size={20} /> Filters</h3>
              </div>
              
              <div className="filter-group">
                <label className="form-label">Price Range / Night</label>
                <input type="range" min="100" max="1000" className="form-range" />
                <div className="range-values">
                  <span>$100</span>
                  <span>$1000+</span>
                </div>
              </div>

              <div className="filter-group">
                <label className="form-label">Guest Capacity</label>
                <select className="form-input">
                  <option>Any</option>
                  <option>1-2 Guests</option>
                  <option>3-4 Guests</option>
                  <option>5+ Guests</option>
                </select>
              </div>

              <div className="filter-group">
                <label className="form-label">Room Type</label>
                <div className="checkbox-group">
                  <label><input type="checkbox" /> Standard</label>
                  <label><input type="checkbox" /> Deluxe</label>
                  <label><input type="checkbox" /> Suite</label>
                  <label><input type="checkbox" /> Villa</label>
                </div>
              </div>

              <div className="filter-group">
                <label className="form-label">Amenities</label>
                <div className="checkbox-group">
                  <label><input type="checkbox" /> Ocean View</label>
                  <label><input type="checkbox" /> Balcony</label>
                  <label><input type="checkbox" /> Private Pool</label>
                </div>
              </div>

              <button className="btn btn-primary w-full">Apply Filters</button>
            </div>
          </aside>

          {/* Rooms Grid */}
          <main className="rooms-main">
            <div className="rooms-toolbar">
              <span>Showing {ROOMS.length} available rooms</span>
              <select className="form-input sort-select">
                <option>Sort by: Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            <div className="rooms-grid-list">
              {ROOMS.map(room => (
                <div key={room.id} className="room-list-card card">
                  <div className="room-list-image">
                    <img src={room.image} alt={room.type} />
                  </div>
                  <div className="room-list-content">
                    <div className="room-list-header">
                      <h3>{room.type}</h3>
                      <div className="room-list-price">
                        <span className="price">${room.price}</span> / night
                      </div>
                    </div>
                    
                    <div className="room-info-tags">
                      <span className="info-tag"><Users size={16} /> Up to {room.capacity} Guests</span>
                      <span className="info-tag"><BedDouble size={16} /> {room.bed}</span>
                    </div>

                    <div className="room-amenities-mini">
                      <span title="Free Wi-Fi"><Wifi size={16} /> Free Wi-Fi</span>
                      <span title="Breakfast"><Coffee size={16} /> Breakfast</span>
                      <span title="AC"><Wind size={16} /> AC</span>
                    </div>

                    <div className="room-list-actions">
                      <Link to={`/rooms/${room.id}`} className="btn btn-outline">View Details</Link>
                      <Link to={`/booking?room=${room.id}`} className="btn btn-primary">Book Now</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
