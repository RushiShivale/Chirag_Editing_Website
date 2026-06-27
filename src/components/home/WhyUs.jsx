import { memo } from 'react';
import {
  FiAperture, FiFilm, FiTool, FiZap, FiWind, FiStar
} from 'react-icons/fi';
import { m } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const reasons = [
  {
    icon: FiAperture,
    title: 'Creative Direction',
    desc: 'Every shoot is thoughtfully art-directed. We scout locations, plan lighting, and craft a visual narrative unique to your story.',
  },
  {
    icon: FiFilm,
    title: 'Cinematic Editing',
    desc: 'Hollywood-grade post-production — meticulous color grading, music selection, and storytelling cuts that make your film unforgettable.',
  },
  {
    icon: FiTool,
    title: 'Professional Equipment',
    desc: 'Sony FX3, Canon R5, Zeiss lenses, DJI drones, and professional lighting — we bring cinema-grade gear to every shoot.',
  },
  {
    icon: FiZap,
    title: 'Fast Delivery',
    desc: 'Preview gallery in 48 hours. Full delivery in 3–4 weeks. Film teaser in 7 days. We respect your timeline.',
  },
  {
    icon: FiWind,
    title: 'Drone Coverage',
    desc: 'Licensed and insured drone pilots delivering breathtaking aerial perspectives that ground-level cameras simply cannot achieve.',
  },
  {
    icon: FiStar,
    title: 'Personalized Experience',
    desc: 'We invest in understanding your love story — your personality, your vision — so every image feels authentically, deeply you.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, translateY: 30 },
  visible: (i) => ({
    opacity: 1,
    translateY: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const WhyUs = memo(() => {
  return (
    <section
      className="section"
      id="why-us"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="container">
        <SectionHeader
          overline="Why Choose Us"
          title="The Chirag Editings Difference"
          subtitle="We don't just document moments — we craft visual legacies with intention, artistry, and obsessive attention to detail."
          center
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginTop: '64px',
        }}>
          {reasons.map((reason, i) => (
            <m.div
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              key={reason.title}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px 32px',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                willChange: 'transform, opacity',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-gold)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(212,175,55,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              data-cursor-hover
            >
              {/* Corner accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0,
                width: 3, height: 60,
                background: 'var(--accent-gold)',
                opacity: 0.6,
              }} />

              {/* Icon */}
              <div style={{
                width: 52, height: 52,
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-md)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '24px',
                color: 'var(--accent-gold)',
                fontSize: '22px',
                background: 'rgba(212,175,55,0.05)',
              }}>
                <reason.icon />
              </div>

              <h3 style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '22px', fontWeight: 600,
                letterSpacing: '-0.01em',
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}>
                {reason.title}
              </h3>

              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '15px', lineHeight: 1.75,
                color: 'var(--text-secondary)',
                margin: 0, maxWidth: '100%',
              }}>
                {reason.desc}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
});

WhyUs.displayName = 'WhyUs';

export default WhyUs;
