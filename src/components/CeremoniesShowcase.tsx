import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Download,
  Sparkles,
  LayoutGrid,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  CEREMONIES,
  type CeremonyEvent,
  buildGoogleCalendarUrl,
  downloadIcsFile,
} from '../data/weddingConfig';
import { playPetalShimmer } from '../utils/soundEffects';

export const CeremoniesShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'story' | 'grid'>('story');
  const [direction, setDirection] = useState<number>(1);

  const activeEvent: CeremonyEvent = CEREMONIES[activeIndex];

  const selectChapter = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
    playPetalShimmer();
  };

  const stepChapter = (delta: number) => {
    const next = (activeIndex + delta + CEREMONIES.length) % CEREMONIES.length;
    setDirection(delta >= 0 ? 1 : -1);
    setActiveIndex(next);
    playPetalShimmer();
  };

  const fireEventConfetti = (ev: CeremonyEvent, e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    confetti({
      particleCount: 55,
      spread: 68,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: ev.confettiColors,
    });
    playPetalShimmer();
  };

  return (
    <section id="ceremonies" className="chola-section ceremonies-section">
      <div className="section-header">
        <span className="chola-eyebrow">Four Chapters • 2D Storybook &amp; 3D Animated Couple Views</span>
        <h2 className="section-title">The Royal Wedding Chronicles</h2>
        <p className="section-subtitle">
          Step through each celebration from 19th to 21st February 2027—every ceremony features its own stylized 2D or 3D
          artwork of Shraddha &amp; Vinayaka!
        </p>

        <div className="view-mode-toggle">
          <button
            type="button"
            className={`mode-pill ${viewMode === 'story' ? 'active' : ''}`}
            onClick={() => setViewMode('story')}
          >
            <BookOpen size={16} />
            <span>Interactive Chapter View</span>
          </button>
          <button
            type="button"
            className={`mode-pill ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={16} />
            <span>All 4 Events Overview</span>
          </button>
        </div>
      </div>

      {viewMode === 'story' ? (
        <div className="ceremony-story-stage">
          {/* Chapter Selector Tabs */}
          <div className="chapter-tabs-row" role="tablist">
            {CEREMONIES.map((ev, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`chapter-tab-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => selectChapter(idx)}
                  style={
                    isSelected
                      ? { borderColor: ev.accentColor, boxShadow: `0 0 24px ${ev.accentColor}38` }
                      : undefined
                  }
                >
                  <span className="tab-roman">{ev.chapterRoman}</span>
                  <span className="tab-name">{ev.title}</span>
                  <span className="tab-date-short">{ev.dateDisplay.split(',')[1]?.trim()}</span>
                </button>
              );
            })}
          </div>

          {/* Animated Royal Chapter Card */}
          <div className="chapter-card-viewport">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={activeEvent.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 65, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -65, scale: 0.97 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="royal-chapter-card"
                style={{ background: activeEvent.themeGradient }}
              >
                <div className="chapter-art-col">
                  <div className="chapter-art-frame">
                    <span className="art-style-ribbon">{activeEvent.artStyleBadge}</span>
                    <img
                      src={activeEvent.image}
                      alt={`${activeEvent.title} illustration of Shraddha and Vinayaka`}
                      className="chapter-couple-img"
                    />
                  </div>
                </div>

                <div className="chapter-details-col">
                  <div className="chapter-topline">
                    <span className="chapter-badge">{activeEvent.chapterRoman}</span>
                    <button
                      type="button"
                      className="celebrate-chip-btn"
                      onClick={(e) => fireEventConfetti(activeEvent, e)}
                    >
                      <Sparkles size={15} />
                      <span>Celebrate!</span>
                    </button>
                  </div>

                  <h3 className="chapter-title">{activeEvent.title}</h3>
                  <p className="chapter-chola-sub">{activeEvent.cholaSubtitle}</p>

                  <p className="chapter-desc">{activeEvent.description}</p>

                  <div className="chapter-logistics-box">
                    <div className="logistic-row">
                      <Calendar size={18} className="logistic-icon" />
                      <div>
                        <strong>{activeEvent.dateDisplay}</strong>
                      </div>
                    </div>
                    <div className="logistic-row">
                      <Clock size={18} className="logistic-icon" />
                      <div>
                        <strong>{activeEvent.timeDisplay}</strong>
                      </div>
                    </div>
                    <div className="logistic-row">
                      <MapPin size={18} className="logistic-icon" />
                      <div>
                        <strong>{activeEvent.venueArea ? `${activeEvent.venueArea}, ` : ''}{activeEvent.venueName}</strong>
                        <div className="logistic-sub">{activeEvent.city}</div>
                      </div>
                    </div>
                  </div>

                  <div className="chapter-swatches-inline">
                    <span className="swatch-label">Attire Vibe: {activeEvent.dressCodeTitle}</span>
                    <div className="swatch-dots">
                      {activeEvent.swatches.map((sw) => (
                        <span
                          key={sw.name}
                          className="swatch-dot"
                          style={{ backgroundColor: sw.hex }}
                          title={sw.name}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="chapter-actions-row">
                    <a
                      href={activeEvent.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gold-primary-btn small"
                    >
                      <MapPin size={16} />
                      <span>Open Venue Map</span>
                      <ExternalLink size={14} />
                    </a>
                    <a
                      href={buildGoogleCalendarUrl(activeEvent)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gold-outline-btn small"
                    >
                      <Calendar size={15} />
                      <span>Google Calendar</span>
                    </a>
                    <button
                      type="button"
                      className="gold-outline-btn small"
                      onClick={() => downloadIcsFile(activeEvent)}
                    >
                      <Download size={15} />
                      <span>.ICS</span>
                    </button>
                  </div>

                  {/* Prev / Next Chapter Arrows */}
                  <div className="chapter-nav-arrows">
                    <button type="button" className="arrow-nav-btn" onClick={() => stepChapter(-1)}>
                      <ChevronLeft size={18} />
                      <span>Previous</span>
                    </button>
                    <span className="chapter-step-indicator">
                      {activeIndex + 1} / {CEREMONIES.length}
                    </span>
                    <button type="button" className="arrow-nav-btn" onClick={() => stepChapter(1)}>
                      <span>Next Chapter</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="ceremonies-all-grid">
          {CEREMONIES.map((ev, idx) => (
            <motion.article
              key={ev.id}
              className="ceremony-mini-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              style={{ background: ev.themeGradient }}
            >
              <div className="mini-card-img-wrap">
                <img src={ev.image} alt={ev.title} loading="lazy" />
                <span className="mini-art-badge">{ev.artStyleBadge}</span>
              </div>
              <div className="mini-card-body">
                <span className="mini-roman">{ev.chapterRoman}</span>
                <h3>{ev.title}</h3>
                <p className="mini-when">
                  {ev.dateDisplay} • <strong>{ev.timeDisplay}</strong>
                </p>
                <p className="mini-where">
                  {ev.venueArea ? `${ev.venueArea}, ` : ''}
                  {ev.venueName}, {ev.city}
                </p>
                <div className="mini-card-actions">
                  <a href={ev.mapsQuery} target="_blank" rel="noopener noreferrer" className="gold-primary-btn small">
                    <MapPin size={14} />
                    <span>Directions</span>
                  </a>
                  <button
                    type="button"
                    className="gold-outline-btn small"
                    onClick={() => {
                      setActiveIndex(idx);
                      setViewMode('story');
                    }}
                  >
                    <span>Open Story</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
};
