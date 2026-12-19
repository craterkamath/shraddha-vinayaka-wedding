import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, MapPin, ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

interface RoyalHeroCourtProps {
  onShowerBlessings: () => void;
  onJumpToEvents: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(): TimeLeft {
  const diff = new Date(WEDDING_CONFIG.muhurthamIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const RoyalHeroCourt: React.FC<RoyalHeroCourtProps> = ({
  onShowerBlessings,
  onJumpToEvents,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(computeTimeLeft);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <header id="royal-court" className="royal-hero-section">
      {/* Grand Chola Sunrise Mandapam Background */}
      <div
        className="royal-hero-bg"
        style={{ backgroundImage: `url(${WEDDING_CONFIG.assets.mandapamHero})` }}
      />
      <div className="royal-hero-vignette" />

      <div className="royal-hero-grid">
        {/* Left: Chola Royal Proclamation & Live Countdown */}
        <motion.div
          className="royal-hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
        >
          <div className="chola-tiger-crest-pill">
            <span className="sanskrit-blessing">ॐ श्री गणेशाय नमः • Vanakkam &amp; Namaskara</span>
          </div>

          <h1 className="hero-couple-heading">
            <span>{WEDDING_CONFIG.brideName}</span>
            <span className="hero-ampersand">&amp;</span>
            <span>{WEDDING_CONFIG.groomName}</span>
          </h1>

          <p className="hero-proclamation">{WEDDING_CONFIG.royalProclamation}</p>

          <div className="hero-meta-badges">
            <span className="hero-meta-chip">
              <Calendar size={16} />
              <span>19 – 21 February 2027</span>
            </span>
            <span className="hero-meta-chip">
              <MapPin size={16} />
              <span>Bengaluru, Karnataka</span>
            </span>
          </div>

          {/* Royal Bronze Countdown */}
          <div className="chola-countdown-row" aria-label="Countdown to Wedding Muhurtham">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="countdown-plaque">
                <span className="countdown-num">{String(item.value).padStart(2, '0')}</span>
                <span className="countdown-lbl">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="hero-cta-group">
            <button type="button" className="gold-primary-btn" onClick={onShowerBlessings}>
              <Sparkles size={18} />
              <span>Shower Mallipoo &amp; Akshathai</span>
            </button>
            <button type="button" className="gold-outline-btn" onClick={onJumpToEvents}>
              <span>Explore 4 Royal Ceremonies</span>
              <ChevronDown size={17} />
            </button>
          </div>
        </motion.div>

        {/* Right: Interactive 3D-Tilt Gilded Tanjore Arch Portrait (2D Chola Vanakkam Art) */}
        <motion.div
          className="royal-hero-portrait-col"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div
            className="tanjore-arch-frame"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            onClick={onShowerBlessings}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            title="Tap to shower Shraddha & Vinayaka with jasmine & marigold petals!"
          >
            <div className="tanjore-portrait-inner">
              <img
                src={WEDDING_CONFIG.assets.coupleVanakkam2D}
                alt="Shraddha and Vinayaka welcoming you in Chola royal attire"
                className="hero-couple-art"
              />
            </div>
            <div className="tanjore-frame-caption">
              <span>✦ 2D Chola Royal Welcome • Tap Portrait to Bless! ✦</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};
