import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { WEDDING_CONFIG } from './data/weddingConfig';
import { TempleGatewayIntro } from './components/TempleGatewayIntro';
import { RoyalHeroCourt } from './components/RoyalHeroCourt';
import { CeremoniesShowcase } from './components/CeremoniesShowcase';
import { CholaKingdomMap } from './components/CholaKingdomMap';
import { DressCodeAndQuiz } from './components/DressCodeAndQuiz';
import { RsvpAndBlessings } from './components/RsvpAndBlessings';
import { FloatingRoyalBar } from './components/FloatingRoyalBar';
import { type PetalItem, PetalShowerOverlay } from './components/PetalShowerOverlay';
import {
  playPetalShimmer,
  startCarnaticAmbientFallback,
  stopCarnaticAmbientFallback,
} from './utils/soundEffects';
import './App.css';

const Chola3DMandapam = lazy(() =>
  import('./components/Chola3DMandapam').then((m) => ({ default: m.Chola3DMandapam }))
);

const CholaKolamDivider = () => (
  <div className="chola-kolam-divider" aria-hidden="true">
    <span className="divider-line" />
    <svg viewBox="0 0 120 32" className="kolam-motif-svg">
      <path
        d="M60 3 L70 16 L60 29 L50 16 Z M34 16 L46 8 L46 24 Z M86 16 L74 8 L74 24 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="60" cy="16" r="3.5" fill="currentColor" />
      <circle cx="22" cy="16" r="2.2" fill="currentColor" />
      <circle cx="98" cy="16" r="2.2" fill="currentColor" />
    </svg>
    <span className="divider-line" />
  </div>
);

function App() {
  const [gatesOpened, setGatesOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingFallbackAudio, setUsingFallbackAudio] = useState(false);
  const [petals, setPetals] = useState<PetalItem[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const triggerPetalShower = useCallback((playChime = true) => {
    if (playChime) playPetalShimmer();
    const kinds: PetalItem['kind'][] = ['mallipoo', 'marigold', 'rose', 'gold'];
    const now = Date.now();
    const batch: PetalItem[] = Array.from({ length: 34 }).map((_, idx) => ({
      id: now + idx,
      left: 3 + ((idx * 97) % 94),
      kind: kinds[idx % kinds.length],
      delay: (idx % 9) * 0.11,
      duration: 3.4 + (idx % 5) * 0.55,
      size: 13 + (idx % 4) * 4,
      drift: (idx % 2 === 0 ? 1 : -1) * (22 + (idx % 4) * 14),
    }));

    setPetals((prev) => [...prev.slice(-24), ...batch]);
    setTimeout(() => {
      const cutoff = Date.now() - 6500;
      setPetals((prev) => prev.filter((p) => p.id > cutoff));
    }, 6800);
  }, []);

  const startMusicWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || usingFallbackAudio) {
      startCarnaticAmbientFallback();
      setUsingFallbackAudio(true);
      setIsPlaying(true);
      return;
    }
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);

    audio.volume = 0.08;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        let vol = 0.08;
        fadeTimerRef.current = window.setInterval(() => {
          vol = Math.min(0.68, vol + 0.06);
          if (audioRef.current) audioRef.current.volume = vol;
          if (vol >= 0.68 && fadeTimerRef.current) {
            window.clearInterval(fadeTimerRef.current);
          }
        }, 120);
      })
      .catch(() => {
        startCarnaticAmbientFallback();
        setUsingFallbackAudio(true);
        setIsPlaying(true);
      });
  }, [usingFallbackAudio]);

  const handleEnterFromTemple = (withMusic: boolean) => {
    if (withMusic) {
      startMusicWithFade();
    }
    setGatesOpened(true);
    triggerPetalShower(false);
  };

  const handleToggleMusic = () => {
    if (usingFallbackAudio) {
      if (isPlaying) {
        stopCarnaticAmbientFallback();
        setIsPlaying(false);
      } else {
        startCarnaticAmbientFallback();
        setIsPlaying(true);
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.68;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          startCarnaticAmbientFallback();
          setUsingFallbackAudio(true);
          setIsPlaying(true);
        });
    }
  };

  const handleAllWicksBlessed = () => {
    triggerPetalShower(false);
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#facc15', '#f97316', '#dc2626', '#ffffff'],
    });
  };

  return (
    <div className="chola-app-root">
      {/* Background Song: Rathinamo (Female Version) */}
      <audio
        ref={audioRef}
        src={WEDDING_CONFIG.audioSrc}
        loop
        preload="auto"
        onError={() => setUsingFallbackAudio(true)}
      />

      {/* Falling Mallipoo Jasmine, Marigold & Golden Akshathai Overlay */}
      <PetalShowerOverlay petals={petals} />

      {/* Act I: 2D Chola Temple Gateway & Zoom-Through Entrance */}
      <TempleGatewayIntro isOpen={gatesOpened} onEnter={handleEnterFromTemple} />

      {/* Floating Royal Bar & Rathinamo Music Toggle */}
      {gatesOpened && (
        <FloatingRoyalBar
          isPlaying={isPlaying}
          onToggleMusic={handleToggleMusic}
          onShowerPetals={() => triggerPetalShower(true)}
          onReplayEntrance={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setGatesOpened(false);
          }}
        />
      )}

      {/* Main Chola Wedding Experience */}
      <main className={`chola-main-scroll ${gatesOpened ? 'entered' : 'pre-entry'}`}>
        <RoyalHeroCourt
          onShowerBlessings={() => triggerPetalShower(true)}
          onJumpToEvents={() => {
            document.getElementById('ceremonies')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <CholaKolamDivider />

        {/* Embedded Interactive 3D Chola Temple Mandapam & Sacred Kuthuvilakku */}
        <Suspense
          fallback={
            <div className="chola-section" style={{ textAlign: 'center' }}>
              Summoning the 3D Tanjore Mandapam...
            </div>
          }
        >
          <Chola3DMandapam onAllWicksLit={handleAllWicksBlessed} />
        </Suspense>

        <CholaKolamDivider />

        {/* 4 Royal Ceremonies with 2D & 3D Couple Illustrations */}
        <CeremoniesShowcase />

        <CholaKolamDivider />

        {/* Illustrated Chola Kingdom Venue Map */}
        <CholaKingdomMap />

        <CholaKolamDivider />

        {/* Royal Attire Guide & Playful Couple Quiz */}
        <DressCodeAndQuiz />

        <CholaKolamDivider />

        {/* Olai Chuvadi RSVP & Live Blessings Wall */}
        <RsvpAndBlessings />

        <footer className="chola-royal-footer">
          <div className="footer-ornament">✦ शुभ विवाह • Subha Vivaham ✦</div>
          <h2 className="footer-couple">{WEDDING_CONFIG.coupleDisplay}</h2>
          <p className="footer-dates">{WEDDING_CONFIG.datesBanner}</p>
          <p className="footer-hashtag">{WEDDING_CONFIG.hashtag}</p>
          <p className="footer-note">
            Crafted with love in the spirit of the Golden Chola Era • Background melody:{' '}
            <em>{WEDDING_CONFIG.audioTrackTitle}</em>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;

