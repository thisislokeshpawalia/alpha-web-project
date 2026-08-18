import { useState } from 'react';
import { X } from 'lucide-react';
import './Gallery.css';

export function Gallery() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const images = [
    { src: 'https://images.unsplash.com/photo-1542314831-c53cdce76540?auto=format&fit=crop&q=80&w=800', category: 'Exterior' },
    { src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
    { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
    { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', category: 'Spa' },
    { src: 'https://images.unsplash.com/photo-1551882547-ff40c0d5bf8f?auto=format&fit=crop&q=80&w=800', category: 'Restaurant' },
    { src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
    { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', category: 'Gym' },
    { src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800', category: 'Villa' },
  ];

  return (
    <div className="gallery-page section-py container">
      <div className="page-header-text">
        <h1 className="page-title text-center">Photo Gallery</h1>
        <p className="page-subtitle text-center">Explore the beauty of LuxeStay.</p>
      </div>

      <div className="gallery-masonry">
        {images.map((img, idx) => (
          <div key={idx} className="gallery-item" onClick={() => setLightboxImg(img.src)}>
            <img src={img.src} alt={img.category} />
            <div className="gallery-overlay">
              <span>{img.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="lightbox" onClick={() => setLightboxImg(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImg(null)}>
            <X size={32} />
          </button>
          <img src={lightboxImg} alt="Enlarged" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
