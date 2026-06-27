import { Link } from 'react-router-dom';
import { memo } from 'react';
import { FiInstagram, FiYoutube, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const footerLinks = {
  Services: [
    { label: 'Wedding Photography', path: '/services' },
    { label: 'Wedding Films', path: '/services' },
    { label: 'Pre-Wedding Shoots', path: '/services' },
    { label: 'Drone Coverage', path: '/services' },
    { label: 'Corporate Shoots', path: '/services' },
    { label: 'Social Media Content', path: '/services' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Contact', path: '/contact' },
  ],
};

const socialLinks = [
  { icon: FiInstagram, label: 'Instagram', href: 'https://www.instagram.com/chirageditings?igsh=MTgwMnhsZnRydmxjeg%3D%3D&utm_source=qr' },
  { icon: FiYoutube, label: 'YouTube', href: 'https://youtube.com/@chiragediting' },
  { icon: FiFacebook, label: 'Facebook', href: 'https://facebook.com/chiragediting' },
];

const Footer = memo(function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-gold)',
    }}>
      {/* Main Footer */}
      <div className="container" style={{ padding: '80px var(--container-padding) 60px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
        }}>
          {/* Brand Column */}
          <div style={{ maxWidth: '280px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px', textDecoration: 'none' }}>
              <div style={{
                width: 36, height: 36,
                border: '1.5px solid var(--accent-gold)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Playfair Display, serif',
                fontSize: '14px', fontWeight: 700,
                color: 'var(--accent-gold)',
              }}>CE</div>
              <span style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '16px', fontWeight: 700,
                letterSpacing: '0.1em',
                color: 'var(--text-primary)',
              }}>CHIRAG EDITINGS</span>
            </Link>

            <p style={{ fontSize: '14px', lineHeight: 1.75, color: 'var(--text-muted)', maxWidth: '240px', marginBottom: '24px' }}>
              Capturing stories that last forever. Premium wedding photography and cinematography.
            </p>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${label}`}
                  style={{
                    width: 36, height: 36,
                    border: '1px solid var(--border-gold)',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.3s ease',
                    fontSize: '16px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-gold)';
                    e.currentTarget.style.color = 'var(--accent-gold)';
                    e.currentTarget.style.background = 'rgba(212,175,55,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-gold)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([groupName, links]) => (
            <div key={groupName}>
              <h3 style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-gold)',
                marginBottom: '20px',
              }}>
                {groupName}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '14px',
                        color: 'var(--text-muted)',
                        textDecoration: 'none',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div>
            <h3 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px', fontWeight: 600,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--accent-gold)', marginBottom: '20px',
            }}>
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { icon: FiPhone, label: '+91 XXXXX XXXXX', href: 'tel:+91XXXXXXXXXX' },
                { icon: FiMail, label: 'hello@chiragediting.com', href: 'mailto:hello@chiragediting.com' },
                { icon: FiMapPin, label: 'Your City, India', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px', color: 'var(--text-muted)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                >
                  <Icon style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                  {label}
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/91XXXXXXXXXX?text=Hi,%20I%20would%20like%20to%20book%20Chirag%20Editings"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                marginTop: '24px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: '#050505',
                background: '#25D366',
                padding: '10px 20px',
                borderRadius: '2px',
                textDecoration: 'none',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.092.537 4.058 1.479 5.778L0 24l6.405-1.473A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.638-.48-5.165-1.328L2 22l1.345-4.751A9.954 9.954 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '20px var(--container-padding)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
      }}>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
          © {year} Chirag Editings. All rights reserved.
        </p>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
          Capturing Stories That Last Forever
        </p>
      </div>
    </footer>
  );
});

export default Footer;
