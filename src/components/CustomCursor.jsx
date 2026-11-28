'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [cursorText, setCursorText] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Mouse coordinate motion values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth lerp physics for fluid outer ring
  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device supports fine hover pointer
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.documentElement.classList.add('has-cursor');

    const handleMouseMove = (e) => {
      setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Check hovered element for data-cursor or link/button
      const target = e.target.closest('[data-cursor], a, button, [role="button"], input, textarea');
      if (target) {
        const text = target.getAttribute('data-cursor');
        if (text) {
          setCursorText(text);
          setIsActive(true);
        } else if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button') {
          setCursorText('');
          setIsActive(true);
        } else {
          setIsActive(false);
          setCursorText('');
        }
      } else {
        setIsActive(false);
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer fluid lerping ring with badge */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center rounded-full will-change-transform"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isActive ? (cursorText ? 84 : 56) : 40,
          height: isActive ? (cursorText ? 84 : 56) : 40,
          backgroundColor: cursorText ? 'var(--color-signal)' : (isActive ? 'rgba(41, 217, 255, 0.15)' : 'rgba(0, 0, 0, 0)'),
          borderColor: cursorText ? 'var(--color-signal)' : 'rgba(41, 217, 255, 0.6)',
          borderWidth: cursorText ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
      >
        {cursorText && (
          <span className="font-sans text-[0.6875rem] font-extrabold tracking-[0.14em] uppercase text-[#050505] select-none">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Center real-time sharp dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] size-1.5 rounded-full bg-[var(--color-signal)] shadow-[0_0_8px_var(--color-signal)] will-change-transform"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
}
