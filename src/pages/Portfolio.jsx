import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { FiMaximize2 } from 'react-icons/fi';
import SectionHeader from '../components/ui/SectionHeader';
import { portfolioItems, portfolioCategories } from '../data/portfolio';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered =
    activeCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === activeCategory);

  const slides = filtered.map((p) => ({ src: p.image, alt: p.title }));

  const openLightbox = useCallback((idx) => setLightboxIndex(idx), []);

  return (
    <>
      {/* Page Header */}
      <section
        style={{
          paddingTop: 'calc(var(--nav-height) + 80px)',
          paddingBottom: '80px',
          background: 'var(--bg-primary)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle background pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url(/images/hero_bg.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: 0.08,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
        }} />

        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <SectionHeader
            overline="Our Portfolio"
            title="Visual Stories"
            subtitle="A curated archive of our finest wedding photography and cinematography work."
            center
          />
        </div>
      </section>

      {/* Filters + Gallery */}
      <section style={{ background: 'var(--bg-primary)', paddingBottom: '120px' }}>
        <div className="container">
          {/* Category Filters */}
          <div style={{
            display: 'flex', gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '56px',
          }}>
            {portfolioCategories.map((cat) => (
              <motion.button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                whileTap={{ scale: 0.96 }}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '12px', fontWeight: 500,
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  padding: '10px 24px',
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
              </motion.button>
            ))}
          </div>

          {/* Masonry Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                columns: '3 280px',
                columnGap: '16px',
              }}
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  style={{
                    breakInside: 'avoid',
                    marginBottom: '16px',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'none',
                  }}
                  data-cursor-hover
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{
                      width: '100%', display: 'block',
                      aspectRatio: i % 4 === 0 ? '3/4' : i % 4 === 1 ? '16/9' : i % 4 === 2 ? '4/3' : '1/1',
                      objectFit: 'cover',
                      transition: 'transform 0.6s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />

                  {/* Hover Overlay */}
                  <div
                    style={{
                      position: 'absolute', inset: 0,
                      background: 'rgba(5,5,5,0.75)',
                      display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center',
                      gap: '12px',
                      opacity: 0, transition: 'opacity 0.3s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                  >
                    <FiMaximize2 style={{ fontSize: '28px', color: 'var(--accent-gold)' }} />
                    <h3 style={{
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '18px', fontWeight: 600,
                      color: '#fff', textAlign: 'center',
                      padding: '0 16px',
                    }}>
                      {item.title}
                    </h3>
                    <span style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '10px', fontWeight: 500,
                      letterSpacing: '0.2em', textTransform: 'uppercase',
                      color: 'var(--accent-gold)',
                      padding: '4px 12px',
                      border: '1px solid var(--accent-gold)',
                    }}>
                      {item.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
              <p>No items in this category yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        styles={{
          container: { backgroundColor: 'rgba(5,5,5,0.97)' },
          root: { '--yarl__color_button': '#D4AF37', '--yarl__color_button_active': '#E8C84A' },
        }}
      />
    </>
  );
}
