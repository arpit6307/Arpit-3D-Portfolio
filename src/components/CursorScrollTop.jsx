// src/components/CursorScrollTop.jsx
import { useState, useEffect, useRef } from 'react';
import { IconArrowUp } from '../icons';

export function CustomCursor() {
  const dot  = useRef();
  const ring = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const raf  = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const move = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };

    const animate = () => {
      // dot snaps immediately
      if (dot.current) {
        dot.current.style.left = mouse.current.x + 'px';
        dot.current.style.top  = mouse.current.y + 'px';
      }
      // ring follows with lag
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.14;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.14;
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + 'px';
        ring.current.style.top  = ringPos.current.y + 'px';
      }
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    const handleOver = (e) => {
      const el = e.target.closest('a,button,[data-cursor]');
      setHovered(!!el);
    };
    const handleDown = () => { setClicked(true); setTimeout(() => setClicked(false), 200); };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', handleOver);
    window.addEventListener('mousedown', handleDown);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dot}  className="cursor-dot" />
      <div ref={ring} className={`cursor-ring ${hovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`} />
    </>
  );
}

export function ScrollToTop() {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const onScroll = () => setVis(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      className={`scroll-top ${vis ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <IconArrowUp size={18} />
    </button>
  );
}
