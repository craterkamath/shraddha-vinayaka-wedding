import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Send, Share2, Heart, Users, Music, Check } from 'lucide-react';
import { CEREMONIES, WEDDING_CONFIG } from '../data/weddingConfig';
import { playLampSparkle } from '../utils/soundEffects';

interface BlessingEntry {
  id: string;
  guestName: string;
  events: string[];
  message: string;
  timestamp: string;
}

const STORAGE_KEY = 'shraddha_vinayaka_chola_blessings_v1';

const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: 'seed-1',
    guestName: 'Elders & Family of Both Houses',
    events: ['Mehendi', 'Haldi', 'Sangeet', 'Muhurtham'],
    message: 'Pathinarum petru peru vaazhvu vaazhga! Wishing Shraddha & Vinayaka a lifetime of love, laughter, and auspicious beginnings.',
    timestamp: 'Royal Blessing Seal',
  },
];

export const RsvpAndBlessings: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestsCount, setGuestsCount] = useState('2');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'Royal Mehendi',
    'Poolside Haldi',
    'Starlit Sangeet',
    'Wedding Muhurtham',
  ]);
  const [songRequest, setSongRequest] = useState('');
  const [blessingMsg, setBlessingMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const [blessings, setBlessings] = useState<BlessingEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BlessingEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_BLESSINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blessings));
    } catch {
      // ignore
    }
  }, [blessings]);

  const toggleEvent = (title: string) => {
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const entry: BlessingEntry = {
      id: `blessing-${Date.now()}`,
      guestName: guestName.trim(),
      events: selectedEvents.length > 0 ? selectedEvents : ['Sending Warm Blessings'],
      message:
        blessingMsg.trim() ||
        `So excited to celebrate ${WEDDING_CONFIG.coupleDisplay}'s royal Chola wedding in Bengaluru!`,
      timestamp: 'Just inscribed on Olai Chuvadi',
    };

    setBlessings((prev) => [entry, ...prev]);
    setSubmitted(true);
    playLampSparkle(4, true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#eab308', '#dc2626', '#fde047', '#ffffff'],
    });
  };

  const buildWhatsAppRsvpUrl = () => {
    const text = [
      `✨ *Vanakkam ${WEDDING_CONFIG.coupleDisplay}!* ✨`,
      `RSVP from: *${guestName || 'Guest'}* (${guestsCount} guest${guestsCount === '1' ? '' : 's'})`,
      `Ceremonies attending: ${selectedEvents.join(', ') || 'Sending blessings from afar'}`,
      songRequest ? `Sangeet song request: ${songRequest}` : '',
      blessingMsg ? `Blessing: "${blessingMsg}"` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const handleShareInvite = async () => {
    const shareUrl = window.location.href;
    const shareText = `✨ Step into the Chola Era! You are invited to celebrate ${WEDDING_CONFIG.coupleDisplay}'s Wedding (19–21 Feb 2027, Bengaluru). Open the temple doors here:`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${WEDDING_CONFIG.coupleDisplay} — Chola Royal Wedding Invite`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or fallback
      }
    }
    const waShare = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    window.open(waShare, '_blank', 'noopener,noreferrer');
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  return (
    <section id="rsvp" className="chola-section rsvp-section">
      <div className="section-header">
        <span className="chola-eyebrow">Olai Chuvadi • Royal Palm-Leaf Inscription</span>
        <h2 className="section-title">Inscribe Your RSVP &amp; Blessings</h2>
        <p className="section-subtitle">
          Let us know which celebrations you’ll grace and leave an auspicious blessing on Shraddha &amp; Vinayaka’s
          Royal Temple Wall!
        </p>
      </div>

      <div className="rsvp-blessings-grid">
        {/* Golden Olai Chuvadi RSVP Form */}
        <form className="olai-rsvp-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="guest-name">Your Name / Family Name *</label>
            <input
              id="guest-name"
              type="text"
              required
              placeholder="e.g., Arjun & Priya Rao"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>

          <div className="form-row-two">
            <div className="form-field">
              <label htmlFor="guest-count">
                <Users size={15} /> Number of Guests
              </label>
              <select
                id="guest-count"
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
              >
                {['1', '2', '3', '4', '5+'].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === '1' ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="sangeet-song">
                <Music size={15} /> Sangeet Floor Song Pick
              </label>
              <input
                id="sangeet-song"
                type="text"
                placeholder="Optional dance floor favourite!"
                value={songRequest}
                onChange={(e) => setSongRequest(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Ceremonies You Will Grace</label>
            <div className="event-checkbox-chips">
              {CEREMONIES.map((ev) => {
                const checked = selectedEvents.includes(ev.title);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    className={`event-check-chip ${checked ? 'checked' : ''}`}
                    onClick={() => toggleEvent(ev.title)}
                  >
                    {checked && <Check size={14} />}
                    <span>{ev.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="blessing-note">
              <Heart size={15} /> Your Blessing for Shraddha &amp; Vinayaka
            </label>
            <textarea
              id="blessing-note"
              rows={3}
              placeholder="Write a warm wish or blessing to inscribe on the Royal Wall..."
              value={blessingMsg}
              onChange={(e) => setBlessingMsg(e.target.value)}
            />
          </div>

          <div className="rsvp-submit-actions">
            <button type="submit" className="gold-primary-btn">
              <Send size={17} />
              <span>{submitted ? 'Inscribed! Add Another' : 'Inscribe Royal RSVP'}</span>
            </button>

            <a
              href={buildWhatsAppRsvpUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-outline-btn"
            >
              <span>Send RSVP on WhatsApp</span>
            </a>
          </div>
        </form>

        {/* Live Blessings Wall + Share E-Invite Card */}
        <div className="blessings-wall-col">
          <div className="share-invite-banner">
            <div>
              <h3>Share the Royal Proclamation</h3>
              <p>Invite friends &amp; family to step through the Chola temple gates!</p>
            </div>
            <button type="button" className="gold-primary-btn small" onClick={handleShareInvite}>
              <Share2 size={16} />
              <span>{shareCopied ? 'Link Copied!' : 'Share on WhatsApp'}</span>
            </button>
          </div>

          <div className="blessings-scroll-list">
            {blessings.map((b) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="blessing-leaf-card"
              >
                <div className="blessing-leaf-header">
                  <strong>{b.guestName}</strong>
                  <span className="blessing-stamp">{b.timestamp}</span>
                </div>
                <p className="blessing-quote">“{b.message}”</p>
                <div className="blessing-tags">
                  {b.events.map((ev) => (
                    <span key={ev} className="blessing-ev-tag">
                      {ev}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
