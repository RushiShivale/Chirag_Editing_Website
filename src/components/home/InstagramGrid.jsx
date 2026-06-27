import { FiInstagram, FiPlus } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import { portfolioItems } from '../../data/portfolio';

// Use portfolio images to fill the 9-cell grid
const igImages = [
  ...portfolioItems.map((p) => p.image),
  '/images/portfolio/prewedding_1.webp',
  '/images/portfolio/drone_1.webp',
  '/images/portfolio/wedding_2.webp',
].slice(0, 9);

export default function InstagramGrid() {
  return (
    <section
      id="instagram"
      style={{ background: 'var(--bg-surface)', padding: 'var(--section-padding) 0' }}
    >
      <div className="container">
        <SectionHeader
          overline="@chirageditings"
          title="Follow Our Journey"
          subtitle="Behind the lens, between the frames — follow us for daily inspiration."
          center
        />

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '4px',
          marginTop: '64px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}>
          {igImages.map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/chirageditings?igsh=MTgwMnhsZnRydmxjeg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: '1',
                display: 'block',
              }}
              data-cursor-hover
            >
              <img
                src={src}
                alt={`Instagram post ${i + 1}`}
                loading="lazy"
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />

              {/* Hover overlay */}
              <div
                style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(5,5,5,0.6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
              >
                <div style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '8px',
                  color: 'var(--accent-gold)',
                }}>
                  <FiPlus style={{ fontSize: '28px' }} />
                  <FiInstagram style={{ fontSize: '20px' }} />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Follow CTA */}
        <div
          style={{ textAlign: 'center', marginTop: '40px' }}
        >
          <a
            href="https://www.instagram.com/chirageditings?igsh=MTgwMnhsZnRydmxjeg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.15em', textTransform: 'uppercase',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-gold)',
              padding: '14px 36px',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-gold)';
              e.currentTarget.style.color = 'var(--accent-gold)';
              e.currentTarget.style.background = 'rgba(212,175,55,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-gold)';
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <FiInstagram />
            Follow @chirageditings
          </a>
        </div>
      </div>
    </section>
  );
}
