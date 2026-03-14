import React from 'react';
import './SupportedCrops.css';

const crops = [
  {
    name: 'Apple',
    diseases: 'Scab, Black Rot, Cedar Rust',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6caa6?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Corn (Maize)',
    diseases: 'Common Rust, Gray Leaf Spot',
    image: 'https://images.unsplash.com/photo-1596701831801-b53d839bbbb3?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Potato',
    diseases: 'Early Blight, Late Blight',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Tomato',
    diseases: 'Bacterial Spot, Leaf Mold, Mosaic Virus',
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?q=80&w=800&auto=format&fit=crop'
  }
];

const SupportedCrops = () => {
  return (
    <section id="supported" className="crops-section">
      <div className="section-header">
        <h2 className="section-title">Supported Crops</h2>
        <p className="section-subtitle">
          Our AI model is currently trained to identify diseases across a variety of essential crops, 
          with more being added continuously.
        </p>
      </div>

      <div className="crops-grid">
        {crops.map((crop, index) => (
          <div key={index} className="crop-card">
            <img src={crop.image} alt={crop.name} className="crop-image" />
            <div className="crop-info">
              <h3 className="crop-name">{crop.name}</h3>
              <p className="crop-diseases">Detects: {crop.diseases}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SupportedCrops;
