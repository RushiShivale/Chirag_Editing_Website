import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCamera, FiFilm, FiMapPin } from 'react-icons/fi';
import SectionHeader from '../components/ui/SectionHeader';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { stats, awards } from '../data/testimonials';

const gear = [
  { name: 'Sony FX3', type: 'Cinema Camera', icon: FiFilm },
  { name: 'Canon EOS R5', type: 'Photography', icon: FiCamera },
  { name: 'DJI Mavic 3 Pro', type: 'Drone', icon: FiFilm },
  { name: 'Sony A7 IV', type: 'Photo + Video', icon: FiCamera },
  { name: 'Zeiss Milvus Lenses', type: 'Cinema Glass', icon: FiCamera },
  { name: 'Aputure 600d', type: 'Professional Lighting', icon: FiFilm },
];

const locations = [
  'Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Goa', 'Udaipur', 'Hyderabad', 'Chennai', 'Jaipur', 'Coorg', 'Lonavala', 'Worldwide'
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section style={{
        position: 'relative',
        paddingTop: 'calc(var(--nav-height) + 80px)',
        paddingBottom: '120px',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/about_bg.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.12,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, var(--bg-primary) 0%, transparent 30%, var(--bg-primary) 100%)',
        }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <SectionHeader
            overline="Our Story"
            title="Behind the Lens"
            subtitle="Meet the artist who transforms your most precious moments into timeless visual poetry."
            center
          />
        </div>
      </section>

      {/* Founder Story */}
      <section style={{ background: 'var(--bg-surface)', padding: '120px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
          className="founder-grid"
          >
            {/* Founder Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ position: 'relative' }}
            >
              <div style={{
                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                aspectRatio: '3/4',
                border: '1px solid var(--border-gold)',
              }}>
                <img
                  src="/images/founder.jpg"
                  alt="Chirag — Founder & Lead Photographer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating tag */}
              <div style={{
                position: 'absolute', bottom: '32px', right: '-20px',
                background: 'var(--accent-gold)',
                color: '#050505',
                padding: '16px 24px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-card)',
              }}>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '24px', fontWeight: 700,
                }}>
                  5+
                </div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px', letterSpacing: '0.15em',
                  textTransform: 'uppercase', fontWeight: 600,
                }}>
                  Years Experience
                </div>
              </div>
            </motion.div>

            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px', fontWeight: 500,
                letterSpacing: '0.25em', textTransform: 'uppercase',
                color: 'var(--accent-gold)', display: 'block', marginBottom: '20px',
              }}>
                Chirag · Founder & Lead Photographer
              </span>

              <h2 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 700, lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: '28px',
              }}>
                Passion for Storytelling, Obsession with Excellence
              </h2>

              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px', lineHeight: 1.85,
                color: 'var(--text-secondary)', marginBottom: '20px', maxWidth: '100%',
              }}>
                I founded Chirag Editings with a singular mission: to capture the unscripted, unguarded moments that define your story. After spending years studying cinematography and working on professional film productions, I realized that weddings are the most important films ever made.
              </p>

              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '16px', lineHeight: 1.85,
                color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '100%',
              }}>
                Every love story is unique, and our role is to translate that uniqueness into images and films that you'll treasure for generations. We don't just photograph weddings — we preserve legacies.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link
                  to="/portfolio"
                  style={{
                    display: 'inline-flex', alignItems: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px', fontWeight: 500,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: '#050505', background: 'var(--accent-gold)',
                    padding: '14px 36px', borderRadius: '2px', textDecoration: 'none',
                  }}
                >
                  View My Work
                </Link>
                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex', alignItems: 'center',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px', fontWeight: 500,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: 'var(--accent-gold)',
                    border: '1px solid var(--accent-gold)',
                    padding: '14px 36px', borderRadius: '2px', textDecoration: 'none',
                    background: 'transparent',
                  }}
                >
                  Book a Call
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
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
                style={{
                  textAlign: 'center', padding: '48px 24px',
                  background: 'var(--bg-primary)',
                }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: 'clamp(36px, 4vw, 56px)',
                  fontWeight: 700, color: 'var(--accent-gold)',
                  lineHeight: 1, marginBottom: '8px',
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

      {/* Mission & Vision */}
      <section style={{ background: 'var(--bg-surface)', padding: '120px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px',
          }} className="mission-grid">
            {[
              {
                label: 'Our Vision',
                text: 'To be recognized as India\'s most trusted and creatively excellent wedding photography and cinematography studio — one that consistently delivers world-class visual storytelling.',
              },
              {
                label: 'Our Mission',
                text: 'To approach every project with the belief that your story is the most important story in the world, and to capture it with the artistry, intention, and emotion it deserves.',
              },
            ].map(({ label, text }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  padding: '48px', border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-card)',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: 3, background: 'var(--accent-gold)',
                }} />
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px', fontWeight: 600,
                  letterSpacing: '0.25em', textTransform: 'uppercase',
                  color: 'var(--accent-gold)', marginBottom: '20px',
                }}>
                  {label}
                </h3>
                <p style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(20px, 2vw, 26px)',
                  fontStyle: 'italic', fontWeight: 400,
                  lineHeight: 1.65, color: 'var(--text-primary)',
                  margin: 0, maxWidth: '100%',
                }}>
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section style={{ background: 'var(--bg-primary)', padding: '120px 0' }}>
        <div className="container">
          <SectionHeader
            overline="Our Arsenal"
            title="Professional Equipment"
            subtitle="Cinema-grade gear for cinema-grade results."
            center
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px', marginTop: '64px',
          }}>
            {gear.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  padding: '28px',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-card)',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-gold)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                <item.icon style={{ color: 'var(--accent-gold)', fontSize: '20px', marginBottom: '12px' }} />
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '18px', fontWeight: 600,
                  color: 'var(--text-primary)', marginBottom: '6px',
                }}>
                  {item.name}
                </div>
                <div style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px', letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: 'var(--text-muted)',
                }}>
                  {item.type}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section style={{ background: 'var(--bg-surface)', padding: '120px 0' }}>
        <div className="container">
          <SectionHeader overline="Recognition" title="Awards & Achievements" center />
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px', marginTop: '56px',
          }}>
            {awards.map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: '32px',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(212,175,55,0.03)',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '40px', fontWeight: 700,
                  color: 'var(--accent-gold)', opacity: 0.3,
                  lineHeight: 1, marginBottom: '12px',
                }}>
                  {award.year}
                </div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '19px', fontWeight: 600,
                  color: 'var(--text-primary)', marginBottom: '8px',
                }}>
                  {award.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px', color: 'var(--accent-gold)',
                  letterSpacing: '0.08em', margin: 0,
                }}>
                  {award.org}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Locations */}
      <section style={{ background: 'var(--bg-primary)', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
            marginBottom: '32px',
          }}>
            <FiMapPin style={{ color: 'var(--accent-gold)' }} />
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.25em', textTransform: 'uppercase',
              color: 'var(--accent-gold)',
            }}>
              We Cover
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {locations.map((loc) => (
              <span
                key={loc}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px', fontWeight: 500,
                  letterSpacing: '0.08em',
                  padding: '8px 20px',
                  border: '1px solid var(--border-gold)',
                  borderRadius: '40px',
                  color: 'var(--text-secondary)',
                  background: 'rgba(212,175,55,0.04)',
                }}
              >
                {loc}
              </span>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .founder-grid, .mission-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
