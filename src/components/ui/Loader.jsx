import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const filmStrip = Array.from({ length: 6 }, (_, i) => i);

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    let start = null;
    const duration = 2200;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(Math.round(pct));

      if (pct < 100) {
        raf = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 200);
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999999,
            background: '#050505',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
          }}
        >
          {/* Film strip animation */}
          <div style={{ display: 'flex', gap: '6px', overflow: 'hidden' }}>
            {filmStrip.map((i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                style={{
                  width: 28,
                  height: 40,
                  border: '1px solid rgba(212,175,55,0.4)',
                  borderRadius: 3,
                  background: `rgba(212,175,55,${0.05 + i * 0.04})`,
                  boxShadow: '0 0 8px rgba(212,175,55,0.1)',
                }}
              />
            ))}
          </div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              background: 'linear-gradient(90deg, #b8962e, #e8c84a, #d4af37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              CHIRAG EDITINGS
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.3em',
              color: '#666',
              marginTop: '6px',
              textTransform: 'uppercase',
            }}>
              Capturing Stories That Last Forever
            </div>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width: 240, position: 'relative' }}>
            <div style={{
              height: 1,
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 1,
              overflow: 'hidden',
            }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #b8962e, #e8c84a)',
                  borderRadius: 1,
                  width: `${progress}%`,
                  transition: 'width 0.1s linear',
                  boxShadow: '0 0 12px rgba(212,175,55,0.5)',
                }}
              />
            </div>
            <div style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.2em',
              color: '#555',
              marginTop: '10px',
              textAlign: 'right',
            }}>
              {progress}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
