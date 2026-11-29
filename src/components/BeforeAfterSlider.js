// src/components/BeforeAfterSlider.js
//
// Drag (or tap) anywhere on the image to compare. Uses pointer events so mouse and touch share one path,
// and touch-action: pan-y so the page still scrolls vertically when a thumb lands on the image.

import { useState, useEffect, useCallback, useRef } from 'react';
import { C, FONT, DISPLAY, R } from '../theme';

export function BeforeAfterSlider({ before, after, alt, height, aspectRatio, focus = 'center', eager = false }) {
  const [pos, setPos]                   = useState(50);
  const [dragging, setDragging]         = useState(false);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded]   = useState(false);
  const [hinted, setHinted]             = useState(false);
  const containerRef                    = useRef(null);
  const bothLoaded                      = beforeLoaded && afterLoaded;

  // One gentle wiggle after load so people know it moves
  useEffect(() => {
    if (!bothLoaded || hinted) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setHinted(true); return; }
    let frame;
    let start = null;
    const duration = 900;
    const animate = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setPos(50 - Math.sin(p * Math.PI) * 15);
      if (p < 1) { frame = requestAnimationFrame(animate); }
      else { setPos(50); setHinted(true); }
    };
    const timer = setTimeout(() => { frame = requestAnimationFrame(animate); }, 600);
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); };
  }, [bothLoaded, hinted]);

  const getPercent = useCallback((clientX) => {
    if (!containerRef.current) return 50;
    const rect = containerRef.current.getBoundingClientRect();
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e) => {
    setHinted(true);
    setDragging(true);
    setPos(getPercent(e.clientX));
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => { if (dragging) setPos(getPercent(e.clientX)); };
  const stopDrag      = () => setDragging(false);
  const onKeyDown     = (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); setHinted(true); setPos((p) => Math.max(0, p - 5)); }
    if (e.key === 'ArrowRight') { e.preventDefault(); setHinted(true); setPos((p) => Math.min(100, p + 5)); }
  };

  const imgStyle = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus, opacity: bothLoaded ? 1 : 0, transition: 'opacity .3s', display: 'block' };
  const tag      = { position: 'absolute', top: '12px', zIndex: 4, pointerEvents: 'none', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', color: 'white', fontSize: '12px', fontWeight: '600', letterSpacing: '0', padding: '5px 11px', borderRadius: '980px' };

  return (
    <div
      ref={containerRef}
      role="slider" tabIndex={0} className="rv-slider" aria-label={`${alt}: before and after comparison. Use left and right arrows.`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)} aria-valuetext={`${Math.round(pos)}% showing the new rims`}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={stopDrag} onPointerCancel={stopDrag} onKeyDown={onKeyDown}
      style={{ position: 'relative', width: '100%', height: aspectRatio ? 'auto' : height, aspectRatio, overflow: 'hidden', cursor: dragging ? 'grabbing' : 'ew-resize', userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y', backgroundColor: C.lineSoft }}
    >
      {!bothLoaded && <div className="skeleton" style={{ position: 'absolute', inset: 0, zIndex: 3, borderRadius: 0 }} />}

      <img src={before} alt={`${alt} before`} onLoad={() => setBeforeLoaded(true)} draggable={false}
        loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} style={imgStyle} />

      <img src={after} alt={`${alt} after`} onLoad={() => setAfterLoaded(true)} draggable={false}
        loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined}
        style={{ ...imgStyle, clipPath: `inset(0 ${100 - pos}% 0 0)` }} />

      {bothLoaded && (
        <>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, transform: 'translateX(-50%)', width: '2px', background: 'white', boxShadow: '0 0 10px rgba(0,0,0,0.5)', zIndex: 4, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '50%', left: `${pos}%`, transform: 'translate(-50%, -50%)', zIndex: 5, width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'white', boxShadow: '0 2px 20px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', pointerEvents: 'none' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18" /></svg>
          </div>
          <div style={{ ...tag, left: '12px', background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.2)', opacity: pos > 12 ? 1 : 0 }}>After</div>
          <div style={{ ...tag, right: '12px', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.3)', opacity: pos < 88 ? 1 : 0 }}>Before</div>
        </>
      )}
    </div>
  );
}

// Card used in the homepage gallery and on the Transformations page: an Apple-style white tile
export function TransformationCard({ pair, onOrder }) {
  return (
    <figure style={{ margin: 0, backgroundColor: C.surface, borderRadius: R.card, padding: '12px', fontFamily: FONT }}>
      <div style={{ borderRadius: R.inner, overflow: 'hidden' }}>
        <BeforeAfterSlider before={pair.before} after={pair.after} alt={pair.car} aspectRatio="4 / 3" focus={pair.focus} />
      </div>
      <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '18px 12px 10px' }}>
        <div>
          <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: '21px', letterSpacing: '-0.01em', color: C.ink, margin: '0 0 2px' }}>{pair.car}</p>
          <p style={{ fontSize: '15px', color: C.inkSoft, margin: 0 }}>{pair.rim.replace('"', '″')}</p>
        </div>
        <button onClick={onOrder} className="rv-link" style={{ whiteSpace: 'nowrap' }}>Try on my car</button>
      </figcaption>
    </figure>
  );
}
