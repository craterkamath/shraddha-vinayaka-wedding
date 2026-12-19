import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface PetalItem {
  id: number;
  left: number;
  kind: 'mallipoo' | 'marigold' | 'rose' | 'gold';
  delay: number;
  duration: number;
  size: number;
  drift: number;
}

interface PetalShowerOverlayProps {
  petals: PetalItem[];
}

export const PetalShowerOverlay: React.FC<PetalShowerOverlayProps> = ({ petals }) => {
  return (
    <div className="petal-shower-overlay" aria-hidden="true">
      <AnimatePresence>
        {petals.map((p) => (
          <motion.div
            key={p.id}
            className={`falling-petal petal-${p.kind}`}
            initial={{ y: -40, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: '106vh',
              x: [0, p.drift, -p.drift * 0.6, p.drift * 0.8],
              opacity: [0, 1, 1, 0],
              rotate: [0, 140, 290, 420],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'easeInOut',
            }}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
