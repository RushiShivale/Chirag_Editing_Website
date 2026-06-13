import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import { testimonials } from '../../data/testimonials';

const featured = testimonials.filter((t) => t.featured);

export default function TestimonialsHome() {
  const [active, setActive] = useState(0);
  const current = featured[active];

  const prev = () => setActive((a) => (a - 1 + featured.length) % featured.length);
  const next = () => setActive((a) => (a + 1) % featured.length);

  return (
    <section className="section" id="testimonials-preview" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '64px' }}>
          <SectionHeader
            overline="Client Stories"
            title="Words From Our Couples"
            subtitle="Over 200 weddings. Hundreds of love stories. Infinite gratitude."
          />
          <Link
            to="/testimonials"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--accent-gold)', textDecoration: 'none', flexShrink: 0,
            }}
          >
            All Reviews <FiArrowRight />
          </Link>
        </div>

        {/* Large featured testimonial */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'center',
          marginBottom: '64px',
        }}
          className="testimonial-grid"
        >
          {/* Quote side */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '24px' }}>
                {Array.from({ length: current.rating }).map((_, i) => (
                  <FiStar key={i} style={{ color: 'var(--accent-gold)', fill: 'var(--accent-gold)', fontSize: '16px' }} />
                ))}
              </div>

              {/* Big quote mark */}
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '120px', lineHeight: 0.5,
                color: 'var(--accent-gold)', opacity: 0.15,
                marginBottom: '16px',
                userSelect: 'none',
              }}>
                "
              </div>

              <blockquote style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.6,
                color: 'var(--text-primary)',
                marginBottom: '32px',
                maxWidth: '100%',
              }}>
                {current.review}
              </blockquote>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid var(--border-gold)',
                  flexShrink: 0,
                }}>
                  <img
                    src={current.avatar}
                    alt={current.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <div style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '18px', fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}>
                    {current.name}
                  </div>
                  <div style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px', color: 'var(--text-muted)',
                    letterSpacing: '0.05em',
                  }}>
                    {current.event} · {current.location} · {current.date}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Image side */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${active}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.4 }}
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                aspectRatio: '4/3',
                border: '1px solid var(--border-gold)',
              }}
            >
              <img
                src={current.avatar}
                alt={current.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation + Indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {[prev, next].map((fn, i) => (
            <button
              key={i}
              onClick={fn}
              style={{
                width: 48, height: 48,
                border: '1px solid var(--border-gold)',
                borderRadius: '50%',
                background: 'transparent',
                color: 'var(--accent-gold)',
                fontSize: '18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-gold)'; e.currentTarget.style.color = '#050505'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--accent-gold)'; }}
            >
              {i === 0 ? <FiChevronLeft /> : <FiChevronRight />}
            </button>
          ))}

          {/* Dots */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: i === active ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: i === active ? 'var(--accent-gold)' : 'var(--border-gold)',
                  border: 'none',
                  cursor: 'none',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <div style={{
            marginLeft: 'auto',
            fontFamily: 'Playfair Display, serif',
            fontSize: '48px',
            fontWeight: 700,
            color: 'var(--accent-gold)',
            lineHeight: 1,
          }}>
            5.0
            <span style={{ fontSize: '14px', fontFamily: 'Inter, sans-serif', color: 'var(--text-muted)', marginLeft: '8px' }}>
              avg rating
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
          .testimonial-grid > div:last-child { display: none; }
        }
      `}</style>
    </section>
  );
}
