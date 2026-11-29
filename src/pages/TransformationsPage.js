// src/pages/TransformationsPage.js

import { NavBar, DropdownMenu, SearchBar } from '../components/NavBar';
import { C, FONT, DISPLAY, specLabel } from '../theme';
import { TransformationCard } from '../components/BeforeAfterSlider';
import { buildMenuItems, buildSearchTargets } from './ThreeDPage';
import { PAIRS } from '../data/transformations';

export function TransformationsPage({ isMobile, isTablet, page, setPage, menuOpen, setMenuOpen, searchOpen, setSearchOpen, searchText, setSearchText, scrollTo, goToForm, handleStartNow }) {
  const bodyFontSize   = isMobile ? '15px' : isTablet ? '16px' : '18px';
  const sectionPadding = isMobile ? '40px 16px' : isTablet ? '60px 32px' : '80px 24px';
  const galleryGap     = isMobile ? '16px' : isTablet ? '20px' : '32px';

  const onSelect = (target) => { target.action(); setSearchOpen(false); setSearchText(''); };
  const menuItems     = buildMenuItems({ setPage, setMenuOpen, handleStartNow, scrollTo });
  const searchTargets = buildSearchTargets({ setPage, setMenuOpen, handleStartNow, scrollTo });

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: C.alt, color: C.ink, fontFamily: FONT }}>
      {searchOpen && <SearchBar searchText={searchText} setSearchText={setSearchText} searchTargets={searchTargets} onSelect={onSelect} onClose={() => { setSearchOpen(false); setSearchText(''); }} />}
      <NavBar isMobile={isMobile} menuOpen={menuOpen} onStart={goToForm} onHome={() => { setPage('home'); setMenuOpen(false); }} onSearch={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }} onMenu={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }} />
      {menuOpen && <DropdownMenu isMobile={isMobile} items={menuItems} />}
      {(menuOpen || searchOpen) && <div onClick={() => { setMenuOpen(false); setSearchOpen(false); }} style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'transparent' }} />}

      <div style={{ paddingTop: '52px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '40px 16px 8px' : '72px 40px 8px' }}>
          <p style={{ ...specLabel(C.inkSoft), fontSize: '19px', margin: '0 0 10px' }}>Real results</p>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.07, color: C.ink, fontSize: isMobile ? '44px' : '72px', margin: 0 }}>
            Transformations.<br /><span style={{ color: C.inkSoft }}>Drag to compare.</span>
          </h1>
          <p style={{ color: C.inkSoft, fontSize: bodyFontSize, margin: '14px 0 0', maxWidth: '520px', lineHeight: 1.6 }}>
            Every photo is a real customer car. Slide across to see the stock wheels become the new set.
          </p>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: sectionPadding }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: galleryGap }}>
            {PAIRS.map((pair, i) => <TransformationCard key={pair.car} pair={pair} index={i + 1} onOrder={goToForm} />)}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: isMobile ? '0 20px 60px' : '0 24px 80px' }}>
          <button onClick={goToForm} className="rv-btn rv-btn-primary" style={{ width: isMobile ? '100%' : 'auto', padding: '18px 28px', fontSize: '19px' }}>
            Get your visualisation <span className="arrow" aria-hidden="true">→</span>
          </button>
          <button onClick={() => setPage('home')} className="rv-link" style={{ fontSize: '16px', padding: '8px' }}>
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
