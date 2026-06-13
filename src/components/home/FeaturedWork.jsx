import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import { portfolioItems, portfolioCategories } from '../../data/portfolio';

export default function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter((p) => p.category === activeCategory);

  return (
    <section className="section" id="featured-work" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
          <SectionHeader
            overline="Our Work"
            title="Featured Stories"
            subtitle="A curated selection of our finest photography and films."
          />
          <motion.div whileHover={{ x: 4 }}>
            <Link
              to="/portfolio"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--accent-gold)',
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              View All <FiArrowRight />
            </Link>
          </motion.div>
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {portfolioCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase',
                padding: '8px 20px',
                borderRadius: '2px',
                border: '1px solid',
                cursor: 'none',
                transition: 'all 0.25s ease',
                background: activeCategory === cat.key ? 'var(--accent-gold)' : 'transparent',
                borderColor: activeCategory === cat.key ? 'var(--accent-gold)' : 'var(--border-gold)',
                color: activeCategory === cat.key ? '#050505' : 'var(--text-secondary)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div style={{
          columns: '3 280px',
          columnGap: '16px',
        }}>
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              style={{
                breakInside: 'avoid',
                marginBottom: '16px',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 'var(--radius-md)',
                cursor: 'none',
              }}
              data-cursor-hover
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{
                  width: '100%',
                  display: 'block',
                  aspectRatio: i % 3 === 0 ? '3/4' : i % 3 === 1 ? '4/3' : '1/1',
                  objectFit: 'cover',
                  transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />

              {/* Hover Overlay */}
              <div
                className="portfolio-overlay"
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.3) 60%, transparent 100%)',
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '24px',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
              >
                <span style={{
                  display: 'inline-block',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '10px', fontWeight: 500,
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'var(--accent-gold)',
                  marginBottom: '8px',
                  padding: '4px 12px',
                  border: '1px solid var(--accent-gold)',
                  borderRadius: '1px',
                  width: 'fit-content',
                }}>
                  {item.label}
                </span>
                <h3 style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '20px', fontWeight: 600,
                  color: '#fff', marginBottom: '4px',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '13px', color: 'var(--text-secondary)',
                  margin: 0, lineHeight: 1.5,
                }}>
                  {item.location}
                </p>
              </div>

              {/* Category Badge (always visible, top right) */}
              <div style={{
                position: 'absolute', top: '12px', left: '12px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '9px', fontWeight: 600,
                letterSpacing: '0.15em', textTransform: 'uppercase',
                color: 'var(--accent-gold)',
                background: 'rgba(5,5,5,0.7)',
                backdropFilter: 'blur(8px)',
                padding: '5px 10px',
                borderRadius: '1px',
              }}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
