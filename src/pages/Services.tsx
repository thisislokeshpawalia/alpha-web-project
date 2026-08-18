import { Coffee, Wind, Monitor as SwimmingPool, Dumbbell as Gym, Sparkles as Spa, Car as Parking, Wifi, Utensils as Restaurant } from 'lucide-react';
import './Services.css';

export function Services() {
  const services = [
    { icon: <Restaurant size={32} />, title: 'Gourmet Restaurant', desc: 'Experience fine dining with our award-winning chefs.' },
    { icon: <Coffee size={32} />, title: '24/7 Room Service', desc: 'Enjoy our delicious menu from the comfort of your room, anytime.' },
    { icon: <SwimmingPool size={32} />, title: 'Infinity Pool', desc: 'Relax by our rooftop infinity pool with stunning city views.' },
    { icon: <Gym size={32} />, title: 'Fitness Center', desc: 'Stay fit with our state-of-the-art gym equipment.' },
    { icon: <Spa size={32} />, title: 'Luxury Spa', desc: 'Rejuvenate your body and mind with our exclusive spa treatments.' },
    { icon: <Parking size={32} />, title: 'Valet Parking', desc: 'Secure and convenient valet parking for all our guests.' },
    { icon: <Wifi size={32} />, title: 'High-Speed Wi-Fi', desc: 'Stay connected with complimentary high-speed internet.' },
    { icon: <Wind size={32} />, title: 'Banquet Hall', desc: 'Host your perfect event in our spacious banquet facilities.' },
  ];

  return (
    <div className="services-page section-py container">
      <div className="page-header-text">
        <h1 className="page-title text-center">Hotel Services & Amenities</h1>
        <p className="page-subtitle text-center">Everything you need for an unforgettable stay.</p>
      </div>

      <div className="services-grid">
        {services.map((service, idx) => (
          <div key={idx} className="service-card card">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
