import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Compass } from 'lucide-react';
import { MAP_LANDMARKS, type MapLandmark, WEDDING_CONFIG } from '../data/weddingConfig';
import { playTempleBell } from '../utils/soundEffects';

export const CholaKingdomMap: React.FC = () => {
  const [selectedLandmark, setSelectedLandmark] = useState<MapLandmark>(MAP_LANDMARKS[0]);

  const handleSelect = (lm: MapLandmark) => {
    setSelectedLandmark(lm);
    playTempleBell(0.95 + lm.number * 0.12);
  };

  return (
    <section id="kingdom-map" className="chola-section map-section">
      <div className="section-header">
        <span className="chola-eyebrow">Royal Cartography • Tap Any Landmark Pin</span>
        <h2 className="section-title">Map of the Chola Celebration Realm</h2>
        <p className="section-subtitle">
          Follow the golden chariot trail across Bengaluru—from Friday’s Emerald Mehendi Court on Haralur Main Road to
          our Poolside Haldi, Starlit Sangeet, and Sunday Muhurtham at MG Magnus Miraya Greens!
        </p>
      </div>

      <div className="kingdom-map-layout">
        {/* Illustrated Chola Parchment Map with Interactive Pins */}
        <div className="parchment-map-stage">
          <img
            src={WEDDING_CONFIG.assets.kingdomMap}
            alt="Illustrated Chola Kingdom Wedding Map"
            className="parchment-map-img"
            loading="lazy"
          />

          {MAP_LANDMARKS.map((lm) => {
            const isActive = selectedLandmark.id === lm.id;
            return (
              <button
                key={lm.id}
                type="button"
                className={`chola-map-pin ${isActive ? 'active' : ''}`}
                style={{
                  left: `${lm.xPercent}%`,
                  top: `${lm.yPercent}%`,
                  '--pin-color': lm.badgeColor,
                } as React.CSSProperties}
                onClick={() => handleSelect(lm)}
                aria-label={`Select ${lm.title}`}
              >
                <span className="pin-pulse" />
                <span className="pin-medallion">{lm.number}</span>
                <span className="pin-label-tooltip">{lm.cholaTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Landmark Scroll Drawer */}
        <div className="landmark-detail-panel">
          <div className="landmark-selector-pills">
            {MAP_LANDMARKS.map((lm) => (
              <button
                key={lm.id}
                type="button"
                className={`landmark-pill-btn ${selectedLandmark.id === lm.id ? 'active' : ''}`}
                onClick={() => handleSelect(lm)}
              >
                <span className="pill-num">{lm.number}</span>
                <span>{lm.cholaTitle}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLandmark.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="landmark-scroll-card"
            >
              <div className="landmark-card-eyebrow">
                <Compass size={16} />
                <span>Royal Stop {selectedLandmark.number} of 3</span>
              </div>
              <h3 className="landmark-chola-heading">{selectedLandmark.cholaTitle}</h3>
              <p className="landmark-ceremonies-tag">{selectedLandmark.ceremoniesSummary}</p>

              <div className="landmark-venue-address">
                <MapPin size={18} />
                <span>{selectedLandmark.venueFull}</span>
              </div>

              <p className="landmark-tip">{selectedLandmark.travelTip}</p>

              <a
                href={selectedLandmark.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-primary-btn"
              >
                <Navigation size={17} />
                <span>Navigate in Google Maps</span>
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
