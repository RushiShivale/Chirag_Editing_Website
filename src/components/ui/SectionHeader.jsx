import { memo } from 'react';
import { m } from 'framer-motion';

/**
 * SectionHeader — Consistent section title block
 */
const SectionHeader = memo(({
  overline,
  title,
  subtitle,
  center = false,
  light = false,
  titleSize = 'default',
}) => {
  const titleSizes = {
    default: 'clamp(32px, 4vw, 52px)',
    sm: 'clamp(24px, 3vw, 36px)',
    lg: 'clamp(40px, 5vw, 72px)',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, translateY: 24 },
    visible: { opacity: 1, translateY: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <m.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      style={{
        textAlign: center ? 'center' : 'left',
        maxWidth: center ? '720px' : 'none',
        margin: center ? '0 auto' : '0',
      }}
    >
      {overline && (
        <m.div
          variants={itemVariants}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
            marginBottom: '16px',
          }}
        >
          <span style={{ width: '24px', height: '1px', background: 'var(--accent-gold)' }} />
          {overline}
          <span style={{ width: '24px', height: '1px', background: 'var(--accent-gold)' }} />
        </m.div>
      )}

      <m.h2
        variants={itemVariants}
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: titleSizes[titleSize],
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          color: light ? '#ffffff' : 'var(--text-primary)',
          marginBottom: subtitle ? '20px' : 0,
        }}
      >
        {title}
      </m.h2>

      {subtitle && (
        <m.p
          variants={itemVariants}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            lineHeight: 1.75,
            color: 'var(--text-secondary)',
            maxWidth: '560px',
            margin: center ? '0 auto' : '0',
          }}
        >
          {subtitle}
        </m.p>
      )}
    </m.div>
  );
});

SectionHeader.displayName = 'SectionHeader';

export default SectionHeader;
