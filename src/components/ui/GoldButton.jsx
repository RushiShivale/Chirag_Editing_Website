import { motion } from 'framer-motion';

/**
 * GoldButton — Primary CTA component
 * variants: 'primary' | 'outline' | 'ghost'
 */
export default function GoldButton({
  children,
  variant = 'primary',
  onClick,
  href,
  as: Tag,
  size = 'md',
  style = {},
  ...rest
}) {
  const sizeStyles = {
    sm: { padding: '10px 24px', fontSize: '13px', letterSpacing: '0.12em' },
    md: { padding: '14px 36px', fontSize: '13px', letterSpacing: '0.14em' },
    lg: { padding: '18px 48px', fontSize: '14px', letterSpacing: '0.16em' },
  };

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 500,
    textTransform: 'uppercase',
    border: 'none',
    borderRadius: '2px',
    cursor: 'none',
    position: 'relative',
    overflow: 'hidden',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'all 0.3s ease',
    ...sizeStyles[size],
  };

  const variantStyles = {
    primary: {
      background: 'var(--accent-gold)',
      color: '#050505',
    },
    outline: {
      background: 'transparent',
      color: 'var(--accent-gold)',
      border: '1px solid var(--accent-gold)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid rgba(255,255,255,0.15)',
    },
  };

  const Component = Tag || (href ? 'a' : 'button');

  return (
    <motion.div style={{ display: 'inline-block' }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <Component
        href={href}
        onClick={onClick}
        style={{ ...baseStyle, ...variantStyles[variant], ...style }}
        {...rest}
      >
        {/* Shimmer overlay on hover */}
        <span style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          transform: 'translateX(-100%)',
          transition: 'transform 0.5s ease',
        }} className="btn-shimmer" />
        <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
      </Component>
    </motion.div>
  );
}
