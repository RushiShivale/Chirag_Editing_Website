import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { process } from '../../data/services';

export default function Experience() {
  return (
    <section
      className="section"
      id="experience"
      style={{ background: 'var(--bg-surface)', overflow: 'hidden' }}
    >
      <div className="container">
        <SectionHeader
          overline="The Process"
          title="Your Journey With Us"
          subtitle="A seamless, luxurious experience from first contact to final delivery."
          center
        />

        {/* Timeline */}
        <div style={{
          position: 'relative',
          marginTop: '80px',
          maxWidth: '800px',
          margin: '80px auto 0',
        }}>
          {/* Vertical connecting line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
            style={{
              position: 'absolute',
              left: 'clamp(24px, 3vw, 39px)',
              top: 0, bottom: 0,
              width: 1,
              background: 'linear-gradient(to bottom, var(--accent-gold), transparent)',
              transformOrigin: 'top',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  display: 'flex',
                  gap: 'clamp(24px, 4vw, 56px)',
                  alignItems: 'flex-start',
                  paddingBottom: i < process.length - 1 ? '48px' : 0,
                  position: 'relative',
                }}
              >
                {/* Step Number Circle */}
                <div style={{ flexShrink: 0, position: 'relative', zIndex: 1 }}>
                  <motion.div
                    whileInView={{ scale: [0, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 + 0.2 }}
                    style={{
                      width: 'clamp(48px, 5vw, 80px)',
                      height: 'clamp(48px, 5vw, 80px)',
                      border: '1.5px solid var(--accent-gold)',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'var(--bg-surface)',
                      boxShadow: '0 0 30px rgba(212,175,55,0.15)',
                    }}
                  >
                    <span style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: 'clamp(20px, 2.5vw, 32px)',
                      fontWeight: 700,
                      color: 'var(--accent-gold)',
                      lineHeight: 1,
                    }}>
                      {String(step.step).padStart(2, '0')}
                    </span>
                  </motion.div>
                </div>

                {/* Content */}
                <div style={{ paddingTop: 'clamp(8px, 1.5vw, 20px)', flex: 1 }}>
                  <h3 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontSize: 'clamp(20px, 2.5vw, 28px)',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '10px',
                    letterSpacing: '-0.01em',
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(14px, 1.5vw, 16px)',
                    lineHeight: 1.75,
                    color: 'var(--text-secondary)',
                    margin: 0, maxWidth: '480px',
                  }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
