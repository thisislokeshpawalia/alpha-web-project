import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Wifi, Coffee, Wind, Users, BedDouble, Check, MapPin, Monitor, Maximize } from 'lucide-react';
import './RoomDetails.css';

export function RoomDetails() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  // Mock data for the specific room
  const room = {
    id: 1,
    type: 'Deluxe Ocean View',
    price: 250,
    capacity: 2,
    bed: '1 King Bed',
    size: '45 sq m / 484 sq ft',
    description: 'Experience true luxury in our Deluxe Ocean View room. Wake up to the sound of waves and breathtaking sunrises from your private balcony. This spacious room features elegant contemporary decor, a plush king-size bed with premium linens, and a luxurious marble bathroom with a rain shower and deep soaking tub.',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: [
      'Free High-Speed Wi-Fi',
      'Smart TV with Streaming Services',
      'Minibar & Espresso Machine',
      'Individually Controlled AC',
      'In-room Safe',
      'Luxury Bath Amenities',
      'Plush Bathrobes & Slippers',
      '24-hour Room Service'
    ]
  };

  return (
    <div className="room-details-page">
      {/* Image Gallery */}
      <section className="room-gallery-section">
        <div className="container">
          <div className="gallery-grid">
            <div className="gallery-main">
              <img src={room.images[activeImage]} alt={room.type} className="main-image" />
            </div>
            <div className="gallery-thumbnails">
              {room.images.map((img, idx) => (
                <div 
                  key={idx} 
                  className={`thumbnail ${activeImage === idx ? 'active' : ''}`}
                  onClick={() => setActiveImage(idx)}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Room Information */}
      <section className="room-info-section section-py bg-surface">
        <div className="container">
          <div className="room-info-layout">
            
            {/* Left Content */}
            <div className="room-details-content">
              <div className="details-header">
                <h1 className="details-title">{room.type}</h1>
                <div className="details-price">
                  <span className="price">${room.price}</span> / night
                </div>
              </div>

              <div className="room-quick-stats">
                <div className="stat-item"><Users size={20} /> <span>Up to {room.capacity} Guests</span></div>
                <div className="stat-item"><BedDouble size={20} /> <span>{room.bed}</span></div>
                <div className="stat-item"><Maximize size={20} /> <span>{room.size}</span></div>
              </div>

              <div className="details-section">
                <h2>Overview</h2>
                <p>{room.description}</p>
              </div>

              <div className="details-section">
                <h2>Room Amenities</h2>
                <div className="amenities-grid-detailed">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="amenity-item">
                      <Check size={18} className="text-success" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Booking Widget */}
            <aside className="booking-sidebar">
              <div className="booking-widget card">
                <div className="widget-header">
                  <h3>Reserve this Room</h3>
                </div>
                <div className="widget-body">
                  <div className="form-group">
                    <label className="form-label">Check-in Date</label>
                    <input type="date" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Check-out Date</label>
                    <input type="date" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Guests</label>
                    <select className="form-input">
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                      <option>2 Adults, 1 Child</option>
                    </select>
                  </div>
                  
                  <div className="price-summary">
                    <div className="summary-row">
                      <span>${room.price} x 1 night</span>
                      <span>${room.price}</span>
                    </div>
                    <div className="summary-row">
                      <span>Taxes & Fees</span>
                      <span>${Math.round(room.price * 0.15)}</span>
                    </div>
                    <div className="summary-total">
                      <span>Total</span>
                      <span>${room.price + Math.round(room.price * 0.15)}</span>
                    </div>
                  </div>

                  <Link to={`/booking?room=${room.id}`} className="btn btn-primary w-full widget-btn">
                    Proceed to Booking
                  </Link>
                  <p className="widget-note">You won't be charged yet.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
