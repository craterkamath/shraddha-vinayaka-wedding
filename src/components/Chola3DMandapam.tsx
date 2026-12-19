import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles as DreiSparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Flame, Moon, RotateCcw, Sun, Bell } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { playLampSparkle, playTempleBell } from '../utils/soundEffects';

interface Chola3DMandapamProps {
  onAllWicksLit?: () => void;
}

interface WickFlameProps {
  angle: number;
  isLit: boolean;
  index: number;
  onToggle: (idx: number) => void;
}

const WickFlame3D: React.FC<WickFlameProps> = ({ angle, isLit, index, onToggle }) => {
  const flameRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const radius = 0.56;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (flameRef.current && isLit) {
      const flicker = 1 + Math.sin(t * 14 + index * 1.7) * 0.12 + Math.cos(t * 23 + index) * 0.06;
      flameRef.current.scale.set(1, flicker, 1);
      flameRef.current.rotation.z = Math.sin(t * 8 + index) * 0.08;
    }
    if (glowRef.current && isLit) {
      const pulse = 1 + Math.sin(t * 9 + index) * 0.15;
      glowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group
      position={[x, 1.48, z]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle(index);
      }}
    >
      {/* Brass spout */}
      <mesh rotation={[0, -angle, Math.PI / 2]} position={[0, -0.04, 0]}>
        <coneGeometry args={[0.11, 0.28, 12]} />
        <meshStandardMaterial color="#d49b27" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Click target sphere for easy mobile tapping */}
      <mesh visible={false}>
        <sphereGeometry args={[0.26, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Cotton wick tip */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.02, 0.025, 0.08, 8]} />
        <meshStandardMaterial color={isLit ? '#fef08a' : '#e5d5b5'} />
      </mesh>

      {isLit && (
        <group position={[0, 0.16, 0]}>
          <mesh ref={flameRef}>
            <coneGeometry args={[0.085, 0.28, 14]} />
            <meshBasicMaterial color="#fde047" />
          </mesh>
          <mesh position={[0, -0.03, 0]} scale={[0.6, 0.65, 0.6]}>
            <coneGeometry args={[0.08, 0.22, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh ref={glowRef}>
            <sphereGeometry args={[0.2, 14, 14]} />
            <meshBasicMaterial color="#fb923c" transparent opacity={0.32} />
          </mesh>
          <pointLight color="#ffb703" intensity={1.35} distance={3.8} decay={2} />
        </group>
      )}
    </group>
  );
};

const HangingTempleBell: React.FC<{ position: [number, number, number]; pitch: number }> = ({
  position,
  pitch,
}) => {
  const bellGroup = useRef<THREE.Group>(null);
  const swingVel = useRef(0);
  const swingAngle = useRef(0);

  useFrame((_, delta) => {
    if (!bellGroup.current) return;
    const dt = Math.min(delta, 0.05);
    const stiffness = 18;
    const damping = 2.4;
    const accel = -stiffness * swingAngle.current - damping * swingVel.current;
    swingVel.current += accel * dt;
    swingAngle.current += swingVel.current * dt;
    bellGroup.current.rotation.z = swingAngle.current;
  });

  const ring = () => {
    swingVel.current = 3.2;
    playTempleBell(pitch);
  };

  return (
    <group
      ref={bellGroup}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        ring();
      }}
    >
      {/* Chain */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.022, 0.022, 0.7, 8]} />
        <meshStandardMaterial color="#c99322" metalness={0.85} roughness={0.3} />
      </mesh>
      {/* Bell dome */}
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.09, 0.24, 0.32, 20]} />
        <meshStandardMaterial color="#e0a82e" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Clapper */}
      <mesh position={[0, -0.95, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#ffd166" metalness={0.95} roughness={0.15} />
      </mesh>
    </group>
  );
};

const LotusFlower3D: React.FC<{ position: [number, number, number]; phase: number }> = ({
  position,
  phase,
}) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 1.6 + phase) * 0.03;
    ref.current.rotation.y = phase + Math.sin(t * 0.5 + phase) * 0.15;
  });

  return (
    <group ref={ref} position={position}>
      {/* Green lily pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.32, 18]} />
        <meshStandardMaterial color="#15803d" roughness={0.65} />
      </mesh>
      {/* Pink lotus petals */}
      {[0, 1, 2, 3, 4, 5].map((p) => {
        const a = (p / 6) * Math.PI * 2;
        return (
          <mesh
            key={p}
            position={[Math.cos(a) * 0.1, 0.08, Math.sin(a) * 0.1]}
            rotation={[0.45, -a, 0]}
          >
            <coneGeometry args={[0.075, 0.2, 8]} />
            <meshStandardMaterial color="#f472b6" roughness={0.4} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
    </group>
  );
};

const CholaMandapamScene: React.FC<{
  litWicks: boolean[];
  onToggleWick: (idx: number) => void;
  nightMode: boolean;
}> = ({ litWicks, onToggleWick, nightMode }) => {
  const lampCrownRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (lampCrownRef.current) {
      lampCrownRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.18;
    }
  });

  const pillarPositions: [number, number, number][] = useMemo(
    () => [
      [-1.75, 0, -1.75],
      [1.75, 0, -1.75],
      [-1.75, 0, 1.75],
      [1.75, 0, 1.75],
    ],
    []
  );

  const lotusRing = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, idx) => {
        const angle = (idx / 8) * Math.PI * 2 + 0.35;
        const r = 3.25;
        return {
          pos: [Math.cos(angle) * r, -0.52, Math.sin(angle) * r] as [number, number, number],
          phase: idx * 0.9,
        };
      }),
    []
  );

  return (
    <group position={[0, -0.45, 0]}>
      {/* Ambient & Directional Chola Sun / Moonlight */}
      <ambientLight intensity={nightMode ? 0.45 : 0.85} color={nightMode ? '#93c5fd' : '#fde68a'} />
      <directionalLight
        position={nightMode ? [-4, 6, 4] : [5, 7, 4]}
        intensity={nightMode ? 0.9 : 1.85}
        color={nightMode ? '#bae6fd' : '#ffedd5'}
      />
      <pointLight position={[0, 3.2, 0]} intensity={nightMode ? 1.4 : 0.8} color="#f59e0b" distance={8} />

      {/* Surrounding Turquoise Temple Lotus Pool (Cylinder is XZ-horizontal by default in Three.js) */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[4.22, 4.35, 0.16, 56]} />
        <meshStandardMaterial
          color={nightMode ? '#0c4a6e' : '#0891b2'}
          metalness={0.35}
          roughness={0.18}
        />
      </mesh>
      {/* Carved Granite Pool Rim */}
      <mesh position={[0, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.25, 0.16, 16, 64]} />
        <meshStandardMaterial color="#b4844c" roughness={0.62} metalness={0.18} />
      </mesh>

      {lotusRing.map((l, i) => (
        <LotusFlower3D key={i} position={l.pos} phase={l.phase} />
      ))}

      {/* Stepped Chola Sandstone Mandapam Plinth */}
      <mesh position={[0, -0.42, 0]}>
        <boxGeometry args={[4.5, 0.28, 4.5]} />
        <meshStandardMaterial color="#a4713e" roughness={0.68} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[3.95, 0.26, 3.95]} />
        <meshStandardMaterial color="#bc874e" roughness={0.6} />
      </mesh>
      {/* Red-and-Gold Rangoli / Kolam Carpet Inlay on Mandapam Floor */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[1.45, 1.5, 0.04, 36]} />
        <meshStandardMaterial color="#7f1d1d" roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.15, 1.38, 36]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Four Carved Chola Temple Pillars with Stepped Capitals & Marigold Rings */}
      {pillarPositions.map(([px, , pz], idx) => (
        <group key={idx} position={[px, 0, pz]}>
          {/* Pillar base */}
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.52, 0.36, 0.52]} />
            <meshStandardMaterial color="#9c6b3b" roughness={0.65} />
          </mesh>
          {/* Lower square shaft */}
          <mesh position={[0, 1.05, 0]}>
            <boxGeometry args={[0.36, 1.4, 0.36]} />
            <meshStandardMaterial color="#b8844c" roughness={0.58} />
          </mesh>
          {/* Decorative gold band + horizontal marigold garland ring */}
          <mesh position={[0, 1.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.25, 0.065, 12, 24]} />
            <meshStandardMaterial color="#f97316" roughness={0.5} />
          </mesh>
          {/* Upper octagonal shaft */}
          <mesh position={[0, 2.38, 0]}>
            <cylinderGeometry args={[0.21, 0.23, 1.05, 8]} />
            <meshStandardMaterial color="#c48f54" roughness={0.55} />
          </mesh>
          {/* Chola corbel capital */}
          <mesh position={[0, 3.0, 0]}>
            <boxGeometry args={[0.62, 0.24, 0.62]} />
            <meshStandardMaterial color="#a4713e" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Tiered Golden Tanjore Gopuram / Vimana Roof */}
      <group position={[0, 3.3, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[4.35, 0.34, 4.35]} />
          <meshStandardMaterial color="#b47b38" roughness={0.5} metalness={0.25} />
        </mesh>
        {/* Marigold Thoranam border */}
        <mesh position={[0, -0.2, 2.15]}>
          <boxGeometry args={[3.9, 0.12, 0.08]} />
          <meshStandardMaterial color="#15803d" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[3.3, 0.44, 3.3]} />
          <meshStandardMaterial color="#c98e3b" roughness={0.42} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.82, 0]}>
          <boxGeometry args={[2.25, 0.42, 2.25]} />
          <meshStandardMaterial color="#d89f3c" roughness={0.38} metalness={0.45} />
        </mesh>
        <mesh position={[0, 1.22, 0]}>
          <cylinderGeometry args={[0.55, 1.15, 0.45, 8]} />
          <meshStandardMaterial color="#e0aa3e" roughness={0.3} metalness={0.65} />
        </mesh>
        {/* Gleaming 24k Gold Temple Kalasham Finial */}
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.08}>
          <group position={[0, 1.65, 0]}>
            <mesh>
              <sphereGeometry args={[0.26, 20, 20]} />
              <meshStandardMaterial color="#facc15" metalness={0.95} roughness={0.14} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <coneGeometry args={[0.1, 0.38, 16]} />
              <meshStandardMaterial color="#fef08a" metalness={0.95} roughness={0.1} />
            </mesh>
          </group>
        </Float>
      </group>

      {/* Two Interactive Hanging Bronze Temple Bells */}
      <HangingTempleBell position={[-0.95, 3.12, 1.75]} pitch={1.0} />
      <HangingTempleBell position={[0.95, 3.12, 1.75]} pitch={1.2} />

      {/* Centerpiece: Sculpted 5-Wick Golden Annapakshi Kuthuvilakku Brass Lamp */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          const nextUnlit = litWicks.findIndex((w) => !w);
          onToggleWick(nextUnlit === -1 ? 0 : nextUnlit);
        }}
      >
        {/* Stepped Circular Brass Pedestal */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.62, 0.76, 0.16, 32]} />
          <meshStandardMaterial color="#b8811c" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.42, 0.56, 0.14, 32]} />
          <meshStandardMaterial color="#d49b27" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Lathe-style Ornamental Stem */}
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[0.11, 0.17, 1.02, 24]} />
          <meshStandardMaterial color="#eab308" metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.94} roughness={0.16} />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <sphereGeometry args={[0.17, 20, 20]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.94} roughness={0.16} />
        </mesh>

        {/* Five-Spouted Sacred Oil Bowl */}
        <mesh position={[0, 1.38, 0]}>
          <cylinderGeometry args={[0.56, 0.24, 0.22, 30]} />
          <meshStandardMaterial color="#eab308" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Warm Ghee Pool inside Lamp */}
        <mesh position={[0, 1.49, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.48, 24]} />
          <meshStandardMaterial color="#d97706" roughness={0.2} metalness={0.4} />
        </mesh>

        {/* 5 Interactive Wicks around the Kuthuvilakku */}
        {[0, 1, 2, 3, 4].map((idx) => (
          <WickFlame3D
            key={idx}
            index={idx}
            angle={(idx / 5) * Math.PI * 2 - Math.PI / 2}
            isLit={litWicks[idx]}
            onToggle={onToggleWick}
          />
        ))}

        {/* Crowned Annapakshi (Sacred Chola Swan) Finial */}
        <group ref={lampCrownRef} position={[0, 1.72, 0]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.13, 0.36, 16]} />
            <meshStandardMaterial color="#facc15" metalness={0.94} roughness={0.15} />
          </mesh>
          {/* Swan body */}
          <mesh position={[0, 0.26, 0]} scale={[1, 0.85, 1.35]}>
            <sphereGeometry args={[0.15, 18, 18]} />
            <meshStandardMaterial color="#fde047" metalness={0.95} roughness={0.14} />
          </mesh>
          {/* Swan arched neck & head */}
          <mesh position={[0, 0.44, 0.12]} rotation={[0.35, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.065, 0.24, 12]} />
            <meshStandardMaterial color="#fde047" metalness={0.95} roughness={0.14} />
          </mesh>
          <mesh position={[0, 0.54, 0.18]}>
            <sphereGeometry args={[0.07, 14, 14]} />
            <meshStandardMaterial color="#fef08a" metalness={0.95} roughness={0.12} />
          </mesh>
          {/* Plumed tail crest */}
          <mesh position={[0, 0.36, -0.16]} rotation={[-0.55, 0, 0]}>
            <coneGeometry args={[0.11, 0.28, 12]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.92} roughness={0.18} />
          </mesh>
        </group>
      </group>

      {/* Floating Golden Fireflies / Sacred Sparks */}
      <DreiSparkles
        count={litWicks.filter(Boolean).length * 14 + 24}
        scale={[6.5, 4.8, 6.5]}
        position={[0, 1.8, 0]}
        size={nightMode ? 3.4 : 2.5}
        speed={0.45}
        color={nightMode ? '#fde047' : '#fbbf24'}
      />
    </group>
  );
};

export const Chola3DMandapam: React.FC<Chola3DMandapamProps> = ({ onAllWicksLit }) => {
  const [litWicks, setLitWicks] = useState<boolean[]>([true, false, false, false, false]);
  const [nightMode, setNightMode] = useState(false);
  const [celebratedAll, setCelebratedAll] = useState(false);

  const litCount = litWicks.filter(Boolean).length;

  const handleToggleWick = (idx: number) => {
    const next = [...litWicks];
    next[idx] = !next[idx];
    const nowLitCount = next.filter(Boolean).length;
    const justCompletedAll = next[idx] && nowLitCount === 5;
    setLitWicks(next);
    playLampSparkle(idx, justCompletedAll);
    if (justCompletedAll && !celebratedAll) {
      setCelebratedAll(true);
      onAllWicksLit?.();
    }
  };

  const lightAllWicks = () => {
    WEDDING_CONFIG.sacredWicks.forEach((_, idx) => {
      setTimeout(() => {
        setLitWicks((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
        playLampSparkle(idx, idx === 4);
      }, idx * 140);
    });
    if (!celebratedAll) {
      setCelebratedAll(true);
      setTimeout(() => onAllWicksLit?.(), 700);
    }
  };

  const resetWicks = () => {
    setLitWicks([false, false, false, false, false]);
    setCelebratedAll(false);
  };

  return (
    <section id="shrine-3d" className="chola-section shrine-3d-section">
      <div className="section-header">
        <span className="chola-eyebrow">Interactive 3D Temple Diorama • Drag 360° &amp; Tap to Bless</span>
        <h2 className="section-title">Light the Sacred Chola Kuthuvilakku</h2>
        <p className="section-subtitle">
          Spin the 3D Tanjore Mandapam, ring the hanging bronze temple bells, and ignite all five sacred wicks of the{' '}
          <em>Annapakshi Kuthuvilakku</em> to bless {WEDDING_CONFIG.coupleDisplay}’s union!
        </p>
      </div>

      <div className={`mandapam-3d-shell ${nightMode ? 'night-sky' : 'sunrise-sky'}`}>
        {/* Top Floating Controls inside 3D Viewport */}
        <div className="mandapam-3d-hud-top">
          <div className="wick-progress-pill">
            <Flame size={16} className={litCount === 5 ? 'flame-complete' : ''} />
            <span>
              {litCount} / 5 Sacred Wicks Lit {litCount === 5 ? '— Auspicious Blessing Complete!' : ''}
            </span>
          </div>

          <div className="mandapam-hud-actions">
            <button
              type="button"
              className="hud-chip-btn"
              onClick={() => {
                playTempleBell(1.08);
              }}
              title="Ring the Chola Temple Bell"
            >
              <Bell size={15} />
              <span>Ring Bell</span>
            </button>
            <button
              type="button"
              className="hud-chip-btn"
              onClick={() => setNightMode((m) => !m)}
            >
              {nightMode ? <Sun size={15} /> : <Moon size={15} />}
              <span>{nightMode ? 'Sunrise Mode' : 'Starlit Sangeet'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Three.js WebGL Canvas */}
        <div className="mandapam-canvas-wrap">
          <Canvas camera={{ position: [0, 2.85, 8.6], fov: 43 }} dpr={[1, 2]}>
            <CholaMandapamScene
              litWicks={litWicks}
              onToggleWick={handleToggleWick}
              nightMode={nightMode}
            />
            <OrbitControls
              target={[0, 1.45, 0]}
              enablePan={false}
              minDistance={5.2}
              maxDistance={11.0}
              minPolarAngle={Math.PI / 4.8}
              maxPolarAngle={Math.PI / 2.06}
              autoRotate
              autoRotateSpeed={0.55}
            />
          </Canvas>
        </div>

        <div className="mandapam-gesture-hint">
          Drag to orbit 360° • Tap the 3D brass bells or lamp spouts directly, or tap the 5 sacred blessings below
        </div>

        {/* 5 Sacred Wicks Interactive Bar */}
        <div className="sacred-wicks-bar">
          {WEDDING_CONFIG.sacredWicks.map((wick, idx) => {
            const active = litWicks[idx];
            return (
              <button
                key={wick.id}
                type="button"
                className={`sacred-wick-btn ${active ? 'lit' : ''}`}
                onClick={() => handleToggleWick(idx)}
              >
                <Flame size={16} />
                <span className="wick-tamil">{wick.tamilName}</span>
                <span className="wick-eng">{wick.english}</span>
              </button>
            );
          })}
        </div>

        <div className="mandapam-bottom-cta">
          {litCount < 5 ? (
            <button type="button" className="gold-primary-btn" onClick={lightAllWicks}>
              <Flame size={18} />
              <span>Ignite All 5 Sacred Wicks</span>
            </button>
          ) : (
            <button type="button" className="gold-outline-btn" onClick={resetWicks}>
              <RotateCcw size={16} />
              <span>Relight Ceremony</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
