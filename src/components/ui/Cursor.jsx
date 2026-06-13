import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  const dotSpringConfig = { damping: 50, stiffness: 500, mass: 0.2 };
  const dotSpringX = useSpring(cursorX, dotSpringConfig);
  const dotSpringY = useSpring(cursorY, dotSpringConfig);

  useEffect(() => {
    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);
    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    const interactives = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, [isVisible, cursorX, cursorY]);

  const ringSize = isHovering ? 48 : isClicking ? 20 : 32;
  const ringOpacity = isVisible ? 1 : 0;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0, left: 0,
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          border: '1.5px solid var(--accent-gold)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: ringOpacity,
          mixBlendMode: 'difference',
          transition: 'width 0.2s ease, height 0.2s ease',
        }}
        animate={{ scale: isClicking ? 0.8 : 1 }}
      />
      {/* Inner dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0, left: 0,
          x: dotSpringX,
          y: dotSpringY,
          translateX: '-50%',
          translateY: '-50%',
          width: 5,
          height: 5,
          background: 'var(--accent-gold)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: ringOpacity,
        }}
      />
    </>
  );
}
