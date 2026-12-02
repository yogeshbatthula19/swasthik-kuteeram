import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './GalleryPage.css';

const galleryImages = [
  { src: "/assets/resort-exterior.webp", category: "exterior" },
  { src: "/assets/resort-night.webp", category: "exterior" },
  { src: "/assets/haldi-ceremony.webp", category: "exterior" },
  { src: "/assets/living-room.webp", category: "living" },
  { src: "/assets/kitchen.webp", category: "kitchen" },
  { src: "/assets/dining-table.webp", category: "dining" },
  { src: "/assets/living-tv-unit.webp", category: "living" },
  { src: "/assets/living-sofa-corner.webp", category: "living" },
  { src: "/assets/kitchen-utensils.webp", category: "kitchen" },
  { src: "/assets/living-coffee-table.webp", category: "living" },
  { src: "/assets/hall-chandelier.webp", category: "hall" },
  { src: "/assets/entrance-carved-door.webp", category: "exterior" },
  { src: "/assets/exterior-swing.webp", category: "exterior" },
  { src: "/assets/lawn-stage.webp", category: "exterior" },
  { src: "/assets/gallery-1.webp", category: "hall" },
  { src: "/assets/gallery-2.webp", category: "pool" },
  { src: "/assets/gallery-3.webp", category: "exterior" },
  { src: "/assets/gallery-4.webp", category: "exterior" },
  { src: "/assets/gallery-5.webp", category: "exterior" },
  { src: "/assets/swastik-1.webp", category: "exterior" },
  { src: "/assets/swastik-2.webp", category: "exterior" },
  { src: "/assets/swastik-3.webp", category: "bedroom" },
  { src: "/assets/swastik-4.webp", category: "exterior" },
  { src: "/assets/swastik-5.webp", category: "exterior" },
  { src: "/assets/swastik-6.webp", category: "exterior" },
  { src: "/assets/swastik-7.webp", category: "pool" },
  { src: "/assets/swastik-8.webp", category: "exterior" },
  { src: "/assets/swastik-9.webp", category: "exterior" },
  { src: "/assets/swastik-10.webp", category: "pool" },
  { src: "/assets/gallery-11.webp", category: "exterior" },
  { src: "/assets/gallery-12.webp", category: "bedroom" },
  { src: "/assets/gallery-13.webp", category: "hall" },
  { src: "/assets/gallery-14.webp", category: "bedroom" }
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'pool', label: 'Pool' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'hall', label: 'Hall' },
  { id: 'living', label: 'Living & TV' },
  { id: 'dining', label: 'Dining' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'exterior', label: 'Exterior' }
];

const GalleryPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredImages = activeTab === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeTab);

  return (
    <div className="gallery-page-container">
      <div className="gallery-page-header">
        <h1 className="gallery-page-title">Gallery</h1>
        <p className="gallery-page-subtitle">A glimpse into Swastik Kuteeram</p>
      </div>

      <div className="gallery-tabs">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`gallery-tab ${activeTab === category.id ? 'active' : ''}`}
            onClick={() => setActiveTab(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      
      <motion.div layout className="gallery-page-grid">
        <AnimatePresence>
          {filteredImages.map((img, index) => (
            <motion.div 
              key={img.src} 
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="gallery-page-card"
            >
              <img src={img.src} alt={`Swastik Kuteeram ${index + 1}`} className="gallery-page-img" loading="lazy" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default GalleryPage;
