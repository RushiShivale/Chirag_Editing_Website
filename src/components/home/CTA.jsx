import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section
      id="cta"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        padding: 'clamp(80px, 12vw, 160px) 0',
      }}
    >
      {/* Background: large radial gold glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 70%)',
      }} />
      {/* Top border line */}
      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%',
        height: 1, background: 'linear-gradient(90deg, transparent, var(--accent-gold), transparent)',
      }} />
      {/* Bottom border line */}
      <div style={{
        position: 'absolute', bottom: 0, left: '10%', right: '10%',
        height: 1, background: 'linear-gradient(90deg, transparent, var(--accent-gold), transparent)',
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px',
            marginBottom: '32px',
          }}
        >
          <span style={{ width: 40, height: 1, background: 'var(--accent-gold)' }} />
          <span style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px', fontWeight: 500,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--accent-gold)',
          }}>
            Ready to Begin?
          </span>
          <span style={{ width: 40, height: 1, background: 'var(--accent-gold)' }} />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(36px, 6vw, 80px)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '24px',
            color: 'var(--text-primary)',
          }}
        >
          Let's Create Something{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--accent-gold-dark), var(--accent-gold-light), var(--accent-gold))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Unforgettable
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(17px, 2vw, 22px)',
            fontStyle: 'italic',
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            margin: '0 auto 48px',
          }}
        >
          Your story deserves to be told beautifully. Let's talk.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link
            to="/contact"
            id="cta-book-now"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#050505',
              background: 'var(--accent-gold)',
              padding: '18px 48px',
              borderRadius: '2px',
              textDecoration: 'none',
              boxShadow: '0 0 32px rgba(212,175,55,0.25)',
              transition: 'all 0.3s ease',
              animation: 'pulse-gold 3s ease-in-out infinite',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--accent-gold-light)';
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 0 48px rgba(212,175,55,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--accent-gold)';
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = '0 0 32px rgba(212,175,55,0.25)';
            }}
          >
            Book Now
          </Link>

          <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi,%20I%20would%20like%20to%20discuss%20my%20wedding%20coverage%20with%20Chirag%20Editings"
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#fff',
              background: '#1a8a4a',
              border: '1px solid #25D366',
              padding: '18px 40px',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = '#25D366'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = '#1a8a4a'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.092.537 4.058 1.479 5.778L0 24l6.405-1.473A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.48-5.165-1.328L2 22l1.345-4.751A9.954 9.954 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
            </svg>
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
