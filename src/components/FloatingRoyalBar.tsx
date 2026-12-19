import React from 'react';
import { Volume2, VolumeX, Sparkles, DoorOpen } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

interface FloatingRoyalBarProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onShowerPetals: () => void;
  onReplayEntrance: () => void;
}

export const FloatingRoyalBar: React.FC<FloatingRoyalBarProps> = ({
  isPlaying,
  onToggleMusic,
  onShowerPetals,
  onReplayEntrance,
}) => {
  const navItems = [
    { label: 'Court', href: '#royal-court' },
    { label: '3D Shrine', href: '#shrine-3d' },
    { label: 'Ceremonies', href: '#ceremonies' },
    { label: 'Map', href: '#kingdom-map' },
    { label: 'Quiz & Attire', href: '#play-zone' },
    { label: 'RSVP', href: '#rsvp' },
  ];

  return (
    <nav className="floating-royal-bar" aria-label="Chola Royal Navigation and Music Controls">
      <div className="royal-bar-inner">
        {/* Music Disc + Play/Pause for Rathinamo (Female Version) */}
        <button
          type="button"
          className={`music-toggle-pill ${isPlaying ? 'playing' : ''}`}
          onClick={onToggleMusic}
          title={`${isPlaying ? 'Pause' : 'Play'} ${WEDDING_CONFIG.audioTrackTitle}`}
        >
          <span className={`chola-vinyl-disc ${isPlaying ? 'spinning' : ''}`} />
          {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span className="music-track-label">Rathinamo</span>
          {isPlaying && (
            <span className="eq-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>

        {/* Section Quick-Jump Links */}
        <div className="royal-nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="royal-nav-link">
              {item.label}
            </a>
          ))}
        </div>

        {/* Playful Quick Actions */}
        <div className="royal-bar-actions">
          <button
            type="button"
            className="bar-icon-btn"
            onClick={onShowerPetals}
            title="Shower Mallipoo & Marigold Petals"
          >
            <Sparkles size={16} />
            <span className="hide-sm">Bless</span>
          </button>
          <button
            type="button"
            className="bar-icon-btn"
            onClick={onReplayEntrance}
            title="Replay the 2D Chola Temple Doorway Entrance"
          >
            <DoorOpen size={16} />
            <span className="hide-sm">Gates</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
