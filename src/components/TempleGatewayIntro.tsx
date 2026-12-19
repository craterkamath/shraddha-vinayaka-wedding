import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { playTempleBell } from '../utils/soundEffects';

interface TempleGatewayIntroProps {
  isOpen: boolean;
  onEnter: (withMusic: boolean) => void;
}

export const TempleGatewayIntro: React.FC<TempleGatewayIntroProps> = ({ isOpen, onEnter }) => {
  const [stage, setStage] = useState<'idle' | 'doors-opening' | 'zooming'>('idle');

  useEffect(() => {
    if (!isOpen) {
      setStage('idle');
    }
  }, [isOpen]);

  const triggerEntrance = (withMusic: boolean) => {
    if (stage !== 'idle') return;
    if (withMusic) {
      playTempleBell(1);
      setTimeout(() => playTempleBell(1.25), 280);
    }
    setStage('doors-opening');
    setTimeout(() => {
      setStage('zooming');
    }, 680);
    setTimeout(() => {
      onEnter(withMusic);
    }, 2350);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="temple-intro-root"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: 'easeOut' } }}
        >
          {/* Ambient golden sunrise & sandstone backdrop behind 2:3 temple gateway */}
          <div
            className="temple-intro-backdrop-blur"
            style={{ backgroundImage: `url(${WEDDING_CONFIG.assets.templeGateway2D})` }}
          />

          {/* Floating golden temple embers */}
          <div className="temple-dust-layer" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="temple-dust-mote"
                style={{
                  left: `${6 + ((i * 19) % 88)}%`,
                  top: `${10 + ((i * 23) % 80)}%`,
                  animationDelay: `${(i * 0.37) % 4}s`,
                  animationDuration: `${4.5 + (i % 4)}s`,
                }}
              />
            ))}
          </div>

          {/* 2:3 Aspect-Locked 2D Chola Temple Stage so doorway alignment is pixel-accurate on all screens */}
          <motion.div
            className="temple-stage-wrapper"
            animate={
              stage === 'zooming'
                ? {
                    scale: 5.8,
                    opacity: [1, 1, 0.08],
                  }
                : stage === 'doors-opening'
                  ? { scale: 1.06, opacity: 1 }
                  : { scale: 1, opacity: 1 }
            }
            transition={
              stage === 'zooming'
                ? { duration: 1.72, ease: [0.32, 0.02, 0.24, 1] }
                : { duration: 0.68, ease: 'easeOut' }
            }
            style={{ transformOrigin: '50% 73.6%' }}
          >
            <div className="temple-gateway-aspect">
              <img
                src={WEDDING_CONFIG.assets.templeGateway2D}
                alt="Ancient Chola Temple Gopuram Gateway"
                className="temple-gateway-img"
              />

              {/* Exact central stone doorway portal (left 36.5%, top 55.2%, width 26.8%, height 36.7%) */}
              <div
                className="temple-doorway-portal"
                onClick={() => triggerEntrance(true)}
                role="button"
                tabIndex={0}
                aria-label="Open the Chola Temple Doors"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') triggerEntrance(true);
                }}
              >
                {/* Inner sanctum warm golden bloom + couple Vanakkam silhouette revealed when doors part */}
                <motion.div
                  className="sanctum-inner-reveal"
                  animate={
                    stage !== 'idle'
                      ? { opacity: 1, scale: 1.08 }
                      : { opacity: 0.65, scale: 1 }
                  }
                  transition={{ duration: 0.8 }}
                >
                  <img
                    src={WEDDING_CONFIG.assets.coupleVanakkam2D}
                    alt="Shraddha and Vinayaka welcoming you"
                    className="sanctum-couple-preview"
                  />
                  <div className="sanctum-light-bloom" />
                </motion.div>

                {/* Carved Left Chola Teak & Cast-Bronze Temple Door */}
                <motion.div
                  className="chola-carved-door chola-door-left"
                  animate={
                    stage !== 'idle'
                      ? { rotateY: -86, filter: 'brightness(1.25)' }
                      : { rotateY: 0 }
                  }
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="door-panel-inner">
                    <div className="door-brass-studs" />
                    <div className="door-medallion">
                      {/* Stylized Chola Lotus & Sun Seal */}
                      <svg viewBox="0 0 64 64" className="door-crest-svg">
                        <circle cx="32" cy="32" r="27" fill="none" stroke="#f7d57e" strokeWidth="2.5" />
                        <circle cx="32" cy="32" r="20" fill="none" stroke="#eab308" strokeWidth="1.2" strokeDasharray="3 3" />
                        <path
                          fill="#fbbf24"
                          d="M32 14c3 5 5 9 5 13a5 5 0 0 1-10 0c0-4 2-8 5-13zm-11 18c4-4 7-5 11-5s7 1 11 5c-4 4-7 5-11 5s-7-1-11-5zm11 6c4 0 8 2 10 6H22c2-4 6-6 10-6z"
                        />
                      </svg>
                    </div>
                    <div className="door-knocker-ring right" />
                  </div>
                </motion.div>

                {/* Carved Right Chola Teak & Cast-Bronze Temple Door */}
                <motion.div
                  className="chola-carved-door chola-door-right"
                  animate={
                    stage !== 'idle'
                      ? { rotateY: 86, filter: 'brightness(1.25)' }
                      : { rotateY: 0 }
                  }
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="door-panel-inner">
                    <div className="door-brass-studs" />
                    <div className="door-medallion">
                      <svg viewBox="0 0 64 64" className="door-crest-svg">
                        <circle cx="32" cy="32" r="27" fill="none" stroke="#f7d57e" strokeWidth="2.5" />
                        <circle cx="32" cy="32" r="20" fill="none" stroke="#eab308" strokeWidth="1.2" strokeDasharray="3 3" />
                        <path
                          fill="#fbbf24"
                          d="M32 14c3 5 5 9 5 13a5 5 0 0 1-10 0c0-4 2-8 5-13zm-11 18c4-4 7-5 11-5s7 1 11 5c-4 4-7 5-11 5s-7-1-11-5zm11 6c4 0 8 2 10 6H22c2-4 6-6 10-6z"
                        />
                      </svg>
                    </div>
                    <div className="door-knocker-ring left" />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Golden Radial Flash as viewer crosses the threshold */}
          <motion.div
            className="temple-threshold-flash"
            initial={{ opacity: 0 }}
            animate={stage === 'zooming' ? { opacity: [0, 0.92, 0] } : { opacity: 0 }}
            transition={{ duration: 1.65, times: [0, 0.72, 1] }}
          />

          {/* Olai Chuvadi (Royal Palm-Leaf Proclamation Card) — fades cleanly as doors swing open */}
          <motion.div
            className="olai-scroll-overlay"
            animate={stage !== 'idle' ? { opacity: 0, y: 28, pointerEvents: 'none' } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="olai-scroll-card">
              <div className="olai-invocation">ॐ • शुभमस्तु • Chola Royal Proclamation</div>
              <h1 className="olai-couple-names">{WEDDING_CONFIG.coupleDisplay}</h1>
              <p className="olai-dates">{WEDDING_CONFIG.datesBanner}</p>

              <div className="olai-cta-row">
                <button
                  type="button"
                  className="royal-enter-btn"
                  onClick={() => triggerEntrance(true)}
                >
                  <Sparkles size={18} />
                  <span>Open Temple Doors</span>
                  <Volume2 size={17} />
                </button>

                <button
                  type="button"
                  className="royal-enter-muted-btn"
                  onClick={() => triggerEntrance(false)}
                  title="Enter silently without music"
                >
                  <VolumeX size={15} />
                  <span>Enter Muted</span>
                </button>
              </div>
              <span className="olai-hint">Tap the carved Chola doors to step inside with “Rathinamo”</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
