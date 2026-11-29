// src/components/NavBar.js

import { IconSearch, IconMenu, IconChevronRight } from './icons';
import { C, FONT, DISPLAY } from '../theme';

const skeletonCSS = `
  @keyframes shimmer {
    0%   { background-position: -700px 0; }
    100% { background-position:  700px 0; }
  }
  .skeleton {
    background: linear-gradient(90deg, #ececf0 25%, #f5f5f7 50%, #ececf0 75%);
    background-size: 700px 100%;
    animation: shimmer 1.4s infinite linear;
    border-radius: 4px;
  }
  .skeleton-dark {
    background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
    background-size: 700px 100%;
    animation: shimmer 1.4s infinite linear;
    border-radius: 4px;
  }
`;

export function SkeletonStyles() {
  return <style>{skeletonCSS}</style>;
}

export function NavBar({ isMobile, onHome, onSearch, onMenu, onStart, menuOpen }) {
  return (
    <nav style={{ position: 'fixed', width: '100%', zIndex: 100, top: 0, backgroundColor: 'rgba(251,251,253,0.8)', backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)', borderBottom: `1px solid ${C.lineSoft}`, boxSizing: 'border-box', fontFamily: FONT }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: isMobile ? '0 16px' : '0 24px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div onClick={onHome} role="link" tabIndex={0} aria-label="Rim Visualizer home" onKeyDown={(e) => { if (e.key === 'Enter') onHome(); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: DISPLAY, fontSize: isMobile ? '17px' : '19px', fontWeight: 600, color: C.ink, cursor: 'pointer', letterSpacing: '-0.02em' }}>
          <span aria-hidden="true" style={{ width: '18px', height: '18px', borderRadius: '50%', border: `4px solid ${C.ink}`, boxSizing: 'border-box', display: 'inline-block' }} />
          Rim Visualizer
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '10px' : '16px' }}>
          <button onClick={onSearch} aria-label="Search" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center' }}>
            <IconSearch size={18} color={C.ink} />
          </button>
          <button onClick={onMenu} aria-label="Menu" aria-expanded={menuOpen === undefined ? undefined : !!menuOpen} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', display: 'flex', alignItems: 'center' }}>
            <IconMenu size={18} color={C.ink} />
          </button>
          {onStart && (
            <button onClick={onStart} className="rv-btn rv-btn-primary" style={{ padding: isMobile ? '6px 12px' : '7px 15px', fontSize: '13px' }}>
              Start now
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export function DropdownMenu({ isMobile, items }) {
  return (
    <div style={{ position: 'fixed', top: '52px', left: 0, right: 0, zIndex: 150, backgroundColor: 'rgba(251,251,253,0.97)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: `1px solid ${C.lineSoft}`, boxShadow: '0 20px 40px rgba(0,0,0,0.08)', padding: '8px 0 16px 0' }}>
      {items.map((item, i) => (
        <button key={i} onClick={item.action}
          style={{ display: 'block', width: '100%', textAlign: 'left', padding: '13px 24px', background: 'none', border: 'none', cursor: 'pointer', fontSize: isMobile ? '22px' : '24px', color: C.ink, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.015em', borderBottom: i < items.length - 1 ? `1px solid ${C.lineSoft}` : 'none' }}
          onMouseEnter={e => e.target.style.color = C.inkSoft}
          onMouseLeave={e => e.target.style.color = C.ink}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function SearchBar({ searchText, setSearchText, searchTargets, onSelect, onClose }) {
  const getResults = (text) => {
    if (!text.trim()) return [];
    const lower = text.toLowerCase();
    return searchTargets.filter(t => t.keywords.some(k => k.includes(lower) || lower.includes(k)));
  };
  const results = getResults(searchText);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }}>
      <div style={{ backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #e0e0e0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <IconSearch size={18} color="#333" />
        <input autoFocus type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && results.length > 0) onSelect(results[0]); if (e.key === 'Escape') onClose(); }}
          placeholder="Search Rim Visualizer.com"
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: '17px', background: 'transparent', color: '#333', fontFamily: FONT }} />
        <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '15px', color: C.ink, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 400 }}>Cancel</button>
      </div>
      {searchText.trim() && (
        <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
          {results.length > 0 ? results.map((r, i) => (
            <button key={i} onClick={() => onSelect(r)}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', textAlign: 'left', padding: '14px 24px', background: 'none', border: 'none', borderBottom: i < results.length - 1 ? '1px solid #f0f0f0' : 'none', cursor: 'pointer', fontSize: '16px', color: C.ink, fontFamily: FONT }}
              onMouseEnter={e => e.currentTarget.style.background = C.canvas}
              onMouseLeave={e => e.currentTarget.style.background = 'none'}>
              <IconChevronRight size={16} color="#9ca3af" />
              {r.label}
            </button>
          )) : (
            <div style={{ padding: '16px 24px', color: '#9ca3af', fontSize: '15px', fontFamily: FONT }}>No results for "{searchText}"</div>
          )}
        </div>
      )}
    </div>
  );
}
