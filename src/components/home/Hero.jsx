import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlay, FiArrowDown } from 'react-icons/fi';
import AnimatedCounter from '../ui/AnimatedCounter';
import { stats } from '../../data/testimonials';

const headline = "Every Frame\nTells A Story";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const scrolled = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${scrolled * 0.4}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Hero section"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '680px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#050505',
      }}
    >
      {/* Background Image with Parallax */}
      <div
        ref={parallaxRef}
        style={{
          position: 'absolute',
          inset: '-10%',
          backgroundImage: 'url(/images/hero_bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform',
        }}
      />

      {/* Cinematic gradient overlays */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.3) 40%, rgba(5,5,5,0.7) 80%, rgba(5,5,5,1) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.6) 100%)',
      }} />

      {/* Film grain overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.4,
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 clamp(20px, 5vw, 80px)',
        maxWidth: '1000px',
        gap: '0',
      }}>
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            marginBottom: '32px',
          }}
        >
          <span style={{ width: 40, height: 1, background: 'var(--accent-gold)', opacity: 0.7 }} />
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
          }}>
            Premium Wedding Photography & Cinematography
          </span>
          <span style={{ width: 40, height: 1, background: 'var(--accent-gold)', opacity: 0.7 }} />
        </motion.div>

        {/* Headline — line by line */}
        <h1 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: 'clamp(52px, 8vw, 110px)',
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: '-0.02em',
          color: '#ffffff',
          marginBottom: '28px',
          whiteSpace: 'pre-line',
        }}>
          {headline.split('\n').map((line, li) => (
            <motion.span
              key={li}
              initial={{ opacity: 0, y: 40, rotateX: 20 }}
              animate={loaded ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.5 + li * 0.25, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'block' }}
            >
              {li === 1 ? (
                <span style={{
                  background: 'linear-gradient(135deg, var(--accent-gold-dark), var(--accent-gold-light), var(--accent-gold))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {line}
                </span>
              ) : line}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.1 }}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(17px, 2.2vw, 24px)',
            fontWeight: 300,
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            marginBottom: '44px',
            fontStyle: 'italic',
          }}
        >
          Creating timeless photographs and cinematic films that preserve emotions forever.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.3 }}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <Link
            to="/portfolio"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: '#050505',
              background: 'var(--accent-gold)',
              padding: '16px 40px',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-gold-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent-gold)'; e.currentTarget.style.transform = 'none'; }}
          >
            View Portfolio
          </Link>

          <Link
            to="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: 'var(--accent-gold)',
              background: 'transparent',
              border: '1px solid var(--accent-gold)',
              padding: '16px 40px',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(212,175,55,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'none'; }}
          >
            Book Your Date
          </Link>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          zIndex: 3,
          background: 'rgba(5,5,5,0.8)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border-gold)',
          padding: '20px var(--container-padding)',
        }}
      >
        <div style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 700,
                color: 'var(--accent-gold)',
                lineHeight: 1,
                marginBottom: '4px',
              }}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2500} />
              </div>
              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 0.5 }}
        style={{
          position: 'absolute',
          right: 'clamp(20px, 3vw, 48px)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          writingMode: 'vertical-rl',
        }}
      >
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '9px',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}>
          Scroll
        </span>
        <div style={{
          width: 1, height: 60,
          background: 'linear-gradient(to bottom, var(--accent-gold), transparent)',
          animation: 'scrollBounce 2s ease-in-out infinite',
        }} />
      </motion.div>
    </section>
  );
}
