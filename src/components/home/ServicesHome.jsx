import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import { services } from '../../data/services';

export default function ServicesHome() {
  return (
    <section className="section" id="services-preview" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <SectionHeader
          overline="What We Offer"
          title="Signature Services"
          subtitle="From intimate ceremonies to grand celebrations — every service crafted to exceed expectations."
          center
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2px',
          marginTop: '64px',
          border: '1px solid var(--border-gold)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}>
          {services.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ position: 'relative', overflow: 'hidden' }}
              data-cursor-hover
            >
              {/* Background image */}
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `url(${svc.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
                className={`svc-bg-${i}`}
              />
              {/* Dark overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.7) 50%, rgba(5,5,5,0.4) 100%)',
                transition: 'background 0.4s ease',
              }} className={`svc-overlay-${i}`} />

              {/* Content */}
              <div
                style={{
                  position: 'relative', zIndex: 2,
                  padding: '48px 36px',
                  minHeight: '280px',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                }}
                onMouseEnter={(e) => {
                  const bg = e.currentTarget.parentElement.querySelector(`.svc-bg-${i}`);
                  const ov = e.currentTarget.parentElement.querySelector(`.svc-overlay-${i}`);
                  if (bg) bg.style.transform = 'scale(1.08)';
                  if (ov) ov.style.background = 'linear-gradient(to top, rgba(5,5,5,0.99) 0%, rgba(5,5,5,0.8) 50%, rgba(5,5,5,0.5) 100%)';
                }}
                onMouseLeave={(e) => {
                  const bg = e.currentTarget.parentElement.querySelector(`.svc-bg-${i}`);
                  const ov = e.currentTarget.parentElement.querySelector(`.svc-overlay-${i}`);
                  if (bg) bg.style.transform = 'scale(1)';
                  if (ov) ov.style.background = 'linear-gradient(to top, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.7) 50%, rgba(5,5,5,0.4) 100%)';
                }}
              >
                {/* Icon */}
                <div style={{
                  width: 44, height: 44,
                  border: '1px solid rgba(212,175,55,0.4)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent-gold)', fontSize: '18px',
                  marginBottom: '16px',
                  background: 'rgba(212,175,55,0.08)',
                }}>
                  <svc.icon />
                </div>

                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '22px', fontWeight: 600,
                  color: '#fff', marginBottom: '10px',
                }}>
                  {svc.title}
                </h3>

                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px', lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                  margin: '0 0 20px',
                  maxWidth: '100%',
                }}>
                  {svc.shortDesc}
                </p>

                <Link
                  to="/services"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12px', fontWeight: 500,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--accent-gold)',
                    textDecoration: 'none',
                    transition: 'gap 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.gap = '10px'}
                  onMouseLeave={(e) => e.currentTarget.style.gap = '6px'}
                >
                  Learn More <FiArrowRight />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
