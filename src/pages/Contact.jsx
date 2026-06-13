import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiYoutube, FiFacebook, FiSend, FiCheck } from 'react-icons/fi';
import SectionHeader from '../components/ui/SectionHeader';

const eventTypes = [
  'Wedding Photography',
  'Wedding Film',
  'Pre-Wedding Shoot',
  'Drone Coverage',
  'Corporate / Commercial',
  'Event Coverage',
  'Social Media Content',
  'Other',
];

const inputStyle = {
  width: '100%',
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
  padding: '14px 18px',
  fontFamily: 'Inter, sans-serif',
  fontSize: '15px',
  color: 'var(--text-primary)',
  outline: 'none',
  transition: 'border-color 0.25s ease',
  display: 'block',
  boxSizing: 'border-box',
};

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', eventType: '', date: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real project, this would call an API
    setSubmitted(true);
  };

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
            overline="Let's Connect"
            title="Book Your Date"
            subtitle="We'd love to hear your story. Fill out the form below and we'll get back to you within 24 hours."
            center
          />
        </div>
      </section>

      {/* Main Contact */}
      <section style={{ background: 'var(--bg-surface)', padding: '0 0 120px' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: '64px',
            alignItems: 'start',
          }}
          className="contact-grid"
          >
            {/* Left: Info */}
            <div>
              {/* Quick info cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {[
                  { icon: FiPhone, label: 'Call / WhatsApp', value: '+91 XXXXX XXXXX', href: 'tel:+91XXXXXXXXXX' },
                  { icon: FiMail, label: 'Email', value: 'hello@chiragediting.com', href: 'mailto:hello@chiragediting.com' },
                  { icon: FiMapPin, label: 'Location', value: 'Your City, India', href: '#' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '16px',
                      padding: '20px 24px',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      textDecoration: 'none',
                      transition: 'border-color 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-gold)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                  >
                    <div style={{
                      width: 44, height: 44,
                      border: '1px solid var(--border-gold)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--accent-gold)', fontSize: '18px',
                      background: 'rgba(212,175,55,0.06)', flexShrink: 0,
                    }}>
                      <Icon />
                    </div>
                    <div>
                      <div style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '11px', fontWeight: 600,
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                        color: 'var(--accent-gold)', marginBottom: '4px',
                      }}>
                        {label}
                      </div>
                      <div style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '15px', color: 'var(--text-primary)',
                      }}>
                        {value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Response promise */}
              <div style={{
                padding: '24px',
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(212,175,55,0.04)',
                marginBottom: '32px',
              }}>
                <div style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '18px', fontWeight: 600,
                  color: 'var(--accent-gold)', marginBottom: '8px',
                }}>
                  ⚡ Quick Response Promise
                </div>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px', lineHeight: 1.7,
                  color: 'var(--text-secondary)', margin: 0, maxWidth: '100%',
                }}>
                  We respond to every inquiry within <strong style={{ color: 'var(--text-primary)' }}>24 hours</strong>. For urgent bookings, WhatsApp us directly for an immediate response.
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi,%20I%20would%20like%20to%20book%20Chirag%20Editings%20for%20my%20event"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  width: '100%',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px', fontWeight: 600,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: '#fff', background: '#25D366',
                  padding: '16px', borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                  marginBottom: '24px',
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.092.537 4.058 1.479 5.778L0 24l6.405-1.473A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.48-5.165-1.328L2 22l1.345-4.751A9.954 9.954 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                </svg>
                Chat on WhatsApp
              </a>

              {/* Social Links */}
              <div style={{ display: 'flex', gap: '12px' }}>
                {[
                  { icon: FiInstagram, href: 'https://instagram.com/chiragediting', label: 'Instagram' },
                  { icon: FiYoutube, href: 'https://youtube.com/@chiragediting', label: 'YouTube' },
                  { icon: FiFacebook, href: 'https://facebook.com/chiragediting', label: 'Facebook' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    style={{
                      flex: 1, padding: '12px',
                      border: '1px solid var(--border-gold)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--text-secondary)', textDecoration: 'none',
                      fontSize: '18px', transition: 'all 0.2s ease',
                      background: 'transparent',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-gold)'; e.currentTarget.style.background = 'rgba(212,175,55,0.06)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent'; }}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(32px, 5vw, 56px)',
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '48px 0' }}
                >
                  <div style={{
                    width: 72, height: 72,
                    border: '2px solid var(--accent-gold)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}>
                    <FiCheck style={{ fontSize: '32px', color: 'var(--accent-gold)' }} />
                  </div>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '28px', fontWeight: 700,
                    color: 'var(--text-primary)', marginBottom: '12px',
                  }}>
                    Inquiry Received!
                  </h3>
                  <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '15px', lineHeight: 1.7,
                    color: 'var(--text-secondary)', maxWidth: '100%',
                  }}>
                    Thank you for reaching out. We'll respond within 24 hours. Looking forward to creating something unforgettable together!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: '26px', fontWeight: 600,
                    color: 'var(--text-primary)', marginBottom: '8px',
                  }}>
                    Send an Inquiry
                  </h3>
                  <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px', color: 'var(--text-muted)',
                    marginBottom: '32px', maxWidth: '100%',
                  }}>
                    All fields marked are required. We keep your info private.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    {[
                      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', required: true },
                      { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
                    ].map(({ name, label, type, placeholder, required }) => (
                      <div key={name}>
                        <label style={{
                          display: 'block',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '12px', fontWeight: 500,
                          letterSpacing: '0.12em', textTransform: 'uppercase',
                          color: 'var(--text-muted)', marginBottom: '8px',
                        }}>
                          {label} {required && <span style={{ color: 'var(--accent-gold)' }}>*</span>}
                        </label>
                        <input
                          id={`contact-${name}`}
                          type={type}
                          name={name}
                          value={form[name]}
                          onChange={handleChange}
                          placeholder={placeholder}
                          required={required}
                          onFocus={() => setFocused(name)}
                          onBlur={() => setFocused('')}
                          style={{
                            ...inputStyle,
                            borderColor: focused === name ? 'var(--accent-gold)' : 'var(--border-subtle)',
                          }}
                        />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{
                      display: 'block', fontFamily: 'Inter, sans-serif',
                      fontSize: '12px', fontWeight: 500,
                      letterSpacing: '0.12em', textTransform: 'uppercase',
                      color: 'var(--text-muted)', marginBottom: '8px',
                    }}>
                      Email <span style={{ color: 'var(--accent-gold)' }}>*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused('')}
                      style={{
                        ...inputStyle,
                        borderColor: focused === 'email' ? 'var(--accent-gold)' : 'var(--border-subtle)',
                      }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label style={{
                        display: 'block', fontFamily: 'Inter, sans-serif',
                        fontSize: '12px', fontWeight: 500,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: 'var(--text-muted)', marginBottom: '8px',
                      }}>
                        Service Needed <span style={{ color: 'var(--accent-gold)' }}>*</span>
                      </label>
                      <select
                        id="contact-eventType"
                        name="eventType"
                        value={form.eventType}
                        onChange={handleChange}
                        required
                        onFocus={() => setFocused('eventType')}
                        onBlur={() => setFocused('')}
                        style={{
                          ...inputStyle,
                          borderColor: focused === 'eventType' ? 'var(--accent-gold)' : 'var(--border-subtle)',
                          cursor: 'none',
                        }}
                      >
                        <option value="">Select a service</option>
                        {eventTypes.map((et) => (
                          <option key={et} value={et}>{et}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{
                        display: 'block', fontFamily: 'Inter, sans-serif',
                        fontSize: '12px', fontWeight: 500,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        color: 'var(--text-muted)', marginBottom: '8px',
                      }}>
                        Event Date
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        onFocus={() => setFocused('date')}
                        onBlur={() => setFocused('')}
                        style={{
                          ...inputStyle,
                          borderColor: focused === 'date' ? 'var(--accent-gold)' : 'var(--border-subtle)',
                          colorScheme: 'dark',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '28px' }}>
                    <label style={{
                      display: 'block', fontFamily: 'Inter, sans-serif',
                      fontSize: '12px', fontWeight: 500,
                      letterSpacing: '0.12em', textTransform: 'uppercase',
                      color: 'var(--text-muted)', marginBottom: '8px',
                    }}>
                      Tell Us Your Story <span style={{ color: 'var(--accent-gold)' }}>*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your event, vision, location, and anything else we should know..."
                      required
                      rows={5}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused('')}
                      style={{
                        ...inputStyle,
                        borderColor: focused === 'message' ? 'var(--accent-gold)' : 'var(--border-subtle)',
                        resize: 'vertical', minHeight: '140px',
                      }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      width: '100%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '14px', fontWeight: 600,
                      letterSpacing: '0.14em', textTransform: 'uppercase',
                      color: '#050505', background: 'var(--accent-gold)',
                      border: 'none', borderRadius: 'var(--radius-md)',
                      padding: '18px',
                      cursor: 'none',
                      transition: 'background 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-gold-light)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent-gold)'}
                  >
                    <FiSend />
                    Send Inquiry
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder, select { color: var(--text-muted); }
        select option { background: var(--bg-card); color: var(--text-primary); }
      `}</style>
    </>
  );
}
