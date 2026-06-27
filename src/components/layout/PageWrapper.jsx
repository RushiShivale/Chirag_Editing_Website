import { useEffect, memo } from 'react';
import { useLocation } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, translateY: 20 },
  enter: { opacity: 1, translateY: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, translateY: -10, transition: { duration: 0.3, ease: 'easeInOut' } },
};

const PageWrapper = memo(({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <m.main
        key={pathname}
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        style={{ minHeight: '100vh', width: '100%' }}
      >
        {children}
      </m.main>
    </AnimatePresence>
  );
});

PageWrapper.displayName = 'PageWrapper';

export default PageWrapper;
