import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiChevronDown } from 'react-icons/fi';
import SectionHeader from '../components/ui/SectionHeader';
import { services, process, faqs } from '../data/services';

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const current = services[activeService];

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
            overline="What We Offer"
            title="Our Services"
            subtitle="Premium photography and cinematography packages tailored to your story."
            center
          />
        </div>
      </section>

      {/* Service Selector + Detail */}
      <section style={{ background: 'var(--bg-surface)', padding: '0 0 120px' }}>
        <div className="container">
          {/* Tab Navigation */}
          <div style={{
            display: 'flex',
            gap: '0',
            borderBottom: '1px solid var(--border-gold)',
            marginBottom: '64px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}>
            {services.map((svc, i) => (
              <button
                key={svc.id}
                onClick={() => setActiveService(i)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px', fontWeight: 500,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '20px 28px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '2px solid',
                  borderBottomColor: activeService === i ? 'var(--accent-gold)' : 'transparent',
                  color: activeService === i ? 'var(--accent-gold)' : 'var(--text-muted)',
                  cursor: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.25s ease',
                }}
              >
                {svc.title}
              </button>
            ))}
          </div>

          {/* Service Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '64px',
                alignItems: 'start',
              }}
              className="service-detail-grid"
            >
              {/* Left: Info */}
              <div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px',
                }}>
                  <div style={{
                    width: 52, height: 52,
                    border: '1px solid var(--border-gold)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--accent-gold)', fontSize: '22px',
                    background: 'rgba(212,175,55,0.05)',
                  }}>
                    <current.icon />
                  </div>
                  <div>
                    <h2 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 'clamp(24px, 3vw, 36px)',
                      fontWeight: 700, color: 'var(--text-primary)',
                      marginBottom: '4px',
                    }}>
                      {current.title}
                    </h2>
                    <p style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '16px', fontStyle: 'italic',
                      color: 'var(--accent-gold)', margin: 0,
                    }}>
                      {current.tagline}
                    </p>
                  </div>
                </div>

                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '16px', lineHeight: 1.8,
                  color: 'var(--text-secondary)',
                  marginBottom: '36px', maxWidth: '100%',
                }}>
                  {current.description}
                </p>

                {/* What's included */}
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '11px', fontWeight: 600,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'var(--accent-gold)', marginBottom: '20px',
                }}>
                  What's Included
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
                  {current.included.map((item) => (
                    <li key={item} style={{
                      display: 'flex', alignItems: 'flex-start', gap: '12px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '15px', color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                    }}>
                      <FiCheck style={{ color: 'var(--accent-gold)', marginTop: '3px', flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div style={{
                  padding: '20px 24px',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(212,175,55,0.04)',
                  marginBottom: '32px',
                }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '11px', fontWeight: 600,
                    letterSpacing: '0.15em', textTransform: 'uppercase',
                    color: 'var(--accent-gold)', display: 'block', marginBottom: '8px',
                  }}>
                    Deliverables
                  </span>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px', color: 'var(--text-secondary)',
                  }}>
                    {current.deliverables}
                  </span>
                </div>

                <Link
                  to="/contact"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '10px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '13px', fontWeight: 500,
                    letterSpacing: '0.15em', textTransform: 'uppercase',
                    color: '#050505', background: 'var(--accent-gold)',
                    padding: '16px 40px', borderRadius: '2px',
                    textDecoration: 'none', transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-gold-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent-gold)'}
                >
                  Get a Quote
                </Link>
              </div>

              {/* Right: Image */}
              <div style={{
                borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                border: '1px solid var(--border-gold)',
                aspectRatio: '4/3',
              }}>
                <img
                  src={current.image}
                  alt={current.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: 'var(--bg-primary)', padding: '120px 0' }}>
        <div className="container">
          <SectionHeader
            overline="How It Works"
            title="Our Process"
            subtitle="A seamless journey from inquiry to your final gallery."
            center
          />
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '24px',
            marginTop: '64px',
          }}>
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: '32px 24px',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-card)',
                  textAlign: 'center',
                }}
              >
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '48px', fontWeight: 700,
                  color: 'var(--accent-gold)', opacity: 0.3,
                  lineHeight: 1, marginBottom: '16px',
                }}>
                  {String(step.step).padStart(2, '0')}
                </div>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px', fontWeight: 600,
                  color: 'var(--text-primary)', marginBottom: '10px',
                }}>
                  {step.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px', lineHeight: 1.7,
                  color: 'var(--text-secondary)', margin: 0, maxWidth: '100%',
                }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section style={{ background: 'var(--bg-surface)', padding: '120px 0' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            overline="FAQs"
            title="Common Questions"
            subtitle="Everything you need to know before booking."
            center
          />
          <div style={{ marginTop: '64px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '24px 0',
                    background: 'none', border: 'none',
                    cursor: 'none', textAlign: 'left',
                    gap: '16px',
                  }}
                >
                  <span style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(17px, 2vw, 21px)',
                    fontWeight: 500, color: 'var(--text-primary)',
                    lineHeight: 1.3,
                  }}>
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ flexShrink: 0 }}
                  >
                    <FiChevronDown style={{ color: 'var(--accent-gold)', fontSize: '20px' }} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '15px', lineHeight: 1.8,
                        color: 'var(--text-secondary)',
                        paddingBottom: '24px', margin: 0, maxWidth: '100%',
                      }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .service-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
