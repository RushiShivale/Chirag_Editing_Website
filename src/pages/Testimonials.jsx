import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/ui/SectionHeader';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { testimonials, stats } from '../data/testimonials';

export default function Testimonials() {
  return (
    <>
      {/* Page Header */}
      <section style={{
        paddingTop: 'calc(var(--nav-height) + 80px)',
        paddingBottom: '80px',
        background: 'var(--bg-primary)',
        textAlign: 'center',
      }}>
        <div className="container">
          <SectionHeader
            overline="Client Love"
            title="Stories From Our Couples"
            subtitle="The most meaningful endorsement we receive is hearing from our clients — in their own words."
            center
          />
        </div>
      </section>

      {/* Rating Banner */}
      <section style={{ background: 'var(--bg-surface)', padding: '0' }}>
        <div style={{
          background: 'var(--accent-gold)',
          padding: '20px var(--container-padding)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '32px',
          flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <FiStar key={s} style={{ color: '#050505', fill: '#050505', fontSize: '20px' }} />
            ))}
          </div>
          <span style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '20px', fontWeight: 700,
            color: '#050505',
          }}>
            5.0 Average · <AnimatedCounter value={200} suffix="+" /> Reviews · 100% Client Satisfaction
          </span>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section style={{ background: 'var(--bg-surface)', padding: '80px 0 120px' }}>
        <div className="container">
          <div style={{
            columns: '2 360px',
            columnGap: '24px',
          }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                style={{
                  breakInside: 'avoid',
                  marginBottom: '24px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '36px',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                  cursor: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-gold)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                {/* Stars */}
                <div style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <FiStar key={si} style={{ color: 'var(--accent-gold)', fill: 'var(--accent-gold)', fontSize: '14px' }} />
                  ))}
                </div>

                {/* Quote */}
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '72px',
                  lineHeight: 0.6,
                  color: 'var(--accent-gold)', opacity: 0.15,
                  marginBottom: '8px',
                  userSelect: 'none',
                }}>
                  "
                </div>

                <blockquote style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(17px, 1.8vw, 21px)',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  lineHeight: 1.65,
                  color: 'var(--text-primary)',
                  marginBottom: '28px',
                  maxWidth: '100%',
                }}>
                  {t.review}
                </blockquote>

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    overflow: 'hidden',
                    border: '1.5px solid var(--border-gold)',
                    flexShrink: 0,
                  }}>
                    <img
                      src={t.avatar}
                      alt={t.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div>
                    <div style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '16px', fontWeight: 600,
                      color: 'var(--text-primary)', marginBottom: '2px',
                    }}>
                      {t.name}
                    </div>
                    <div style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '12px', color: 'var(--text-muted)',
                      letterSpacing: '0.05em',
                    }}>
                      {t.event} · {t.location} · {t.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section style={{ background: 'var(--bg-primary)', padding: '80px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1px',
            background: 'var(--border-gold)',
            border: '1px solid var(--border-gold)',
            borderRadius: 'var(--radius-lg)', overflow: 'hidden',
          }}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{ textAlign: 'center', padding: '48px 24px', background: 'var(--bg-primary)' }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 700,
                  color: 'var(--accent-gold)', lineHeight: 1, marginBottom: '8px',
                }}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px', letterSpacing: '0.18em',
                  textTransform: 'uppercase', color: 'var(--text-secondary)',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'var(--bg-surface)', padding: '80px 0',
        textAlign: 'center', borderTop: '1px solid var(--border-gold)',
      }}>
        <div className="container">
          <h2 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 700,
            color: 'var(--text-primary)', marginBottom: '16px',
          }}>
            Ready to Write Your Story?
          </h2>
          <p style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '20px', fontStyle: 'italic',
            color: 'var(--text-secondary)', marginBottom: '36px',
          }}>
            Join 200+ happy couples who trusted us with their most precious day.
          </p>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#050505', background: 'var(--accent-gold)',
              padding: '18px 48px', borderRadius: '2px', textDecoration: 'none',
            }}
          >
            Start Your Inquiry
          </Link>
        </div>
      </section>
    </>
  );
}
