// src/pages/HomePage.js — laid out like apple.com: centred headlines, alternating white / light-grey sections,
// black pill buttons, no bright colours. The car photos are the only colour on the page.

import { useState, useEffect } from 'react';
import ReactGA from 'react-ga4';
import { NavBar, DropdownMenu, SearchBar } from '../components/NavBar';
import { BeforeAfterSlider, TransformationCard } from '../components/BeforeAfterSlider';
import { PAIRS, HERO_PAIR } from '../data/transformations';
import { IconAlert } from '../components/icons';
import UploadTile from '../components/UploadTile';
import PaymentLoader from '../components/PaymentLoader';
import RimSizeSelect from '../components/RimSizeSelect';
import PackageSelector, { PACKAGES } from '../components/PackageSelector';
import { uploadToCloudinary, validateForm } from '../utils/cloudinary';
import { buildMenuItems, buildSearchTargets } from './ThreeDPage';
import { C, FONT, DISPLAY, R } from '../theme';

const CONTACT_EMAIL = 'visualiserstudios1@gmail.com';

const Label = ({ children, htmlFor, id }) => (
  <label htmlFor={htmlFor} id={id} style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: C.ink, marginBottom: '8px' }}>{children}</label>
);

export function HomePage({ isMobile, isTablet, page, setPage, menuOpen, setMenuOpen, searchOpen, setSearchOpen, searchText, setSearchText, showForm, setShowForm, scrollTo, handleStartNow }) {
  const [formData, setFormData]         = useState({ name: '', email: '', phone: '', rimInch: '' });
  const [rimImage, setRimImage]         = useState(null);
  const [vehicleImage, setVehicleImage] = useState(null);
  const [sending, setSending]           = useState(false);
  const [stage, setStage]               = useState(0);
  const [formError, setFormError]       = useState('');
  const [packageId, setPackageId]       = useState(2);

  const selectedPackage = PACKAGES.find((p) => p.id === packageId) || PACKAGES[1];

  const h1Size   = isMobile ? '44px' : isTablet ? '64px' : '80px';
  const h2Size   = isMobile ? '34px' : isTablet ? '44px' : '56px';
  const subSize  = isMobile ? '19px' : isTablet ? '22px' : '24px';
  const padX     = isMobile ? '20px' : isTablet ? '32px' : '40px';
  const padY     = isMobile ? '64px' : isTablet ? '88px' : '112px';
  const wrap     = (max = '1080px') => ({ maxWidth: max, margin: '0 auto' });
  const headline = (size, color = C.ink) => ({ fontFamily: DISPLAY, fontWeight: 600, fontSize: size, lineHeight: 1.07, letterSpacing: '-0.015em', color, margin: 0, textWrap: 'balance' });
  const sub      = (color = C.inkSoft) => ({ fontSize: subSize, lineHeight: 1.35, fontWeight: 400, letterSpacing: '-0.01em', color, margin: '14px auto 0', maxWidth: '640px', textWrap: 'balance' });

  // Form abandonment tracking
  useEffect(() => {
    if (!showForm) return;
    const handleLeave = () => {
      if (!sending) ReactGA.event({ category: 'Purchase', action: 'form_abandoned' });
    };
    window.addEventListener('beforeunload', handleLeave);
    return () => window.removeEventListener('beforeunload', handleLeave);
  }, [showForm, sending]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (rimImage && !allowedTypes.includes(rimImage.type)) { setFormError('Rim image must be a JPG or PNG file.'); return; }
    if (vehicleImage && !allowedTypes.includes(vehicleImage.type)) { setFormError('Car image must be a JPG or PNG file.'); return; }
    if (rimImage && rimImage.size > 35 * 1024 * 1024) { setFormError('Rim image must be under 35MB.'); return; }
    if (vehicleImage && vehicleImage.size > 35 * 1024 * 1024) { setFormError('Car image must be under 35MB.'); return; }

    const validationError = validateForm({ ...formData, rimImage, vehicleImage });
    if (validationError) { setFormError(validationError); return; }

    ReactGA.event({ category: 'Purchase', action: 'payment_attempted' });
    let redirecting = false;
    setSending(true);
    setStage(0);
    try {
      const rimImageUrl = await uploadToCloudinary(rimImage);
      setStage(1);
      const vehicleImageUrl = await uploadToCloudinary(vehicleImage);
      setStage(2);

      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name.trim(), email: formData.email.trim(), phone: formData.phone.trim(), rimSize: formData.rimInch, rimImageUrl, vehicleImageUrl, packageId }),
      });

      const result = await response.json();
      if (!response.ok) {
        setFormError(result.error || 'Something went wrong. Please try again.');
        document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      setStage(3);
      await new Promise((resolve) => setTimeout(resolve, 700));

      const form = document.createElement('form');
      form.method = 'POST';
      form.action = result.payfastUrl;
      Object.entries(result.payfastData).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden'; input.name = key; input.value = value;
        form.appendChild(input);
      });
      document.body.appendChild(form);
      redirecting = true;
      form.submit();

    } catch {
      setFormError('Something went wrong. Please check your connection and try again.');
      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' });
    } finally {
      if (!redirecting) { setSending(false); setStage(0); }
    }
  };

  const onSelect       = (target) => { target.action(); setSearchOpen(false); setSearchText(''); };
  const menuItems      = buildMenuItems({ setPage, setMenuOpen, handleStartNow, scrollTo });
  const searchTargets  = buildSearchTargets({ setPage, setMenuOpen, handleStartNow, scrollTo });
  const openTerms      = () => { setPage('terms'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openAllResults = () => { setPage('transformations'); window.scrollTo({ top: 0 }); };

  const facts = [
    { v: 'Under 3 h', k: 'Typical delivery time' },
    { v: '16–23″',    k: 'Rim sizes covered' },
    { v: '1 free',    k: 'Modification with every package' },
    { v: `R${PACKAGES[0].price}`, k: 'Starting price' },
  ];

  const steps = [
    { n: '1', t: 'Snap your car.',         d: 'A clear side-on photo works best. JPG or PNG, straight from your phone.' },
    { n: '2', t: 'Add the rims you like.', d: 'A photo or screenshot of the rim, plus the size you want, from 16″ to 23″.' },
    { n: '3', t: 'Get your edit.',         d: 'A realistic image of your car on those rims, emailed to you, usually within 3 hours.' },
  ];

  const faqs = [
    { q: 'How does Rim Visualizer work?', a: 'Simply fill in your details, upload a photo of your rim and your vehicle, and submit. Our team will create a professional visualisation showing exactly how your chosen rims will look on your car.' },
    { q: 'How long does a visualisation take?', a: 'Most visualisations are delivered within 30 min to 3 hours. We will contact you directly at the email address you provided.' },
    { q: 'What image formats are accepted?', a: 'We accept JPG and PNG images only. Make sure your photos are clear and well lit for the best results.' },
    { q: 'What rim sizes do you support?', a: 'We currently support rim sizes from 16 to 23 inches.' },
    { q: 'Is there a cost for the visualisation?', a: 'We offer three packages. Starter (R24.99) includes 1 visualisation and 1 free modification. Standard (R49.99) includes 3 visualisations and 1 free modification. Pro (R129.99) includes 10 visualisations and 5 free modifications.' },
    { q: 'How do I contact Rim Visualizer?', a: `You can reach us at ${CONTACT_EMAIL}. We typically respond within 24 hours.` },
  ];

  const formHeading = (t) => (
    <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '22px' : '24px', letterSpacing: '-0.01em', margin: '16px 0 0', paddingTop: '24px', borderTop: `1px solid ${C.lineSoft}` }}>{t}</p>
  );

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: C.canvas, color: C.ink, fontFamily: FONT }}>
      <a href="#main" className="rv-skip">Skip to content</a>
      {searchOpen && <SearchBar searchText={searchText} setSearchText={setSearchText} searchTargets={searchTargets} onSelect={onSelect} onClose={() => { setSearchOpen(false); setSearchText(''); }} />}
      <NavBar isMobile={isMobile} menuOpen={menuOpen} onStart={handleStartNow} onHome={() => { setPage('home'); setMenuOpen(false); }} onSearch={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }} onMenu={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }} />
      {menuOpen && <DropdownMenu isMobile={isMobile} items={menuItems} />}
      {(menuOpen || searchOpen) && <div onClick={() => { setMenuOpen(false); setSearchOpen(false); }} style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'transparent' }} />}

      {/* Hero */}
      <section id="main" tabIndex={-1} style={{ outline: 'none', textAlign: 'center', padding: isMobile ? `92px ${padX} 56px` : `128px ${padX} 80px` }}>
        <div className="rv-rise" style={wrap('980px')}>
          <p style={{ fontSize: isMobile ? '17px' : '19px', fontWeight: 600, color: C.inkSoft, margin: '0 0 10px' }}>Rim Visualizer</p>
          <h1 style={headline(h1Size)}>See the rims on your car before you buy.</h1>
          <p style={sub()}>Send us a photo of your car and the rims you like. We'll email you a realistic edit, usually within 3 hours.</p>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: isMobile ? '14px' : '28px', marginTop: '32px', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
            <button onClick={handleStartNow} className="rv-btn rv-btn-primary" style={{ padding: '14px 26px', fontSize: '17px', width: isMobile ? '100%' : 'auto', maxWidth: '320px' }}>
              Start now
            </button>
            <button onClick={() => scrollTo('gallery')} className="rv-link">See real results</button>
          </div>
          <p style={{ fontSize: '14px', color: C.inkSoft, margin: '18px 0 0' }}>From R{PACKAGES[0].price}. Secure checkout with PayFast.</p>
        </div>

        <figure className="rv-rise" style={{ ...wrap('1080px'), margin: isMobile ? '48px auto 0' : '72px auto 0', animationDelay: '.1s' }}>
          <div style={{ borderRadius: R.card, overflow: 'hidden', boxShadow: SHADOW_SOFT }}>
            <BeforeAfterSlider before={HERO_PAIR.before} after={HERO_PAIR.after} alt={HERO_PAIR.car} aspectRatio={HERO_PAIR.ratio} eager />
          </div>
          <figcaption style={{ fontSize: '14px', color: C.inkSoft, marginTop: '16px' }}>
            Real customer edit: {HERO_PAIR.car}, {HERO_PAIR.rim.replace('"', '″').toLowerCase()}. Drag to compare.
          </figcaption>
        </figure>
      </section>

      {/* Order Form */}
      {showForm && (
        <section id="order" style={{ backgroundColor: C.alt, padding: `${padY} ${padX}` }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}>
            <h2 style={headline(h2Size)}>Get your visualisation.</h2>
            <p style={sub()}>Choose a package, add two photos and pay securely.</p>
          </div>
          <div style={{ ...wrap('880px'), backgroundColor: C.surface, borderRadius: R.card, padding: isMobile ? '24px 18px' : '44px 48px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {formError && (
                <div role="alert" style={{ padding: '14px 16px', backgroundColor: C.alt, borderRadius: R.input, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <IconAlert size={16} color={C.danger} />
                  <p style={{ color: C.danger, fontSize: '15px', margin: 0 }}>{formError}</p>
                </div>
              )}

              <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '22px' : '24px', letterSpacing: '-0.01em', margin: 0 }}>Choose a package.</p>
              <PackageSelector selected={packageId} onSelect={setPackageId} />

              {formHeading('Your details.')}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0,1fr)' : 'repeat(2, minmax(0,1fr))', gap: '18px' }}>
                <div>
                  <Label htmlFor="f-name">Full name</Label>
                  <input id="f-name" autoComplete="name" aria-required="true" className="rv-input" type="text" placeholder="Thabo Mokoena" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} maxLength={100} />
                </div>
                <div>
                  <Label htmlFor="f-email">Email address</Label>
                  <input id="f-email" autoComplete="email" aria-required="true" className="rv-input" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} maxLength={200} />
                </div>
                <div>
                  <Label htmlFor="f-phone">Phone (optional)</Label>
                  <input id="f-phone" autoComplete="tel" className="rv-input" type="tel" placeholder="+27 123 456 789" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} maxLength={20} />
                </div>
                <div>
                  <Label id="f-rim-label">Rim size</Label>
                  <RimSizeSelect labelId="f-rim-label" value={formData.rimInch} onChange={(size) => setFormData({ ...formData, rimInch: size })} />
                </div>
              </div>

              {formHeading('Your photos.')}
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0,1fr)' : 'repeat(2, minmax(0,1fr))', gap: '18px' }}>
                <div>
                  <Label htmlFor="f-rim-img">Rim image</Label>
                  <UploadTile id="f-rim-img" file={rimImage} onChange={setRimImage} />
                </div>
                <div>
                  <Label htmlFor="f-car-img">Your car image</Label>
                  <UploadTile id="f-car-img" file={vehicleImage} onChange={setVehicleImage} />
                </div>
              </div>

              <PaymentLoader open={sending} stage={stage} packageName={selectedPackage.name} price={selectedPackage.price} rimSize={formData.rimInch} rimFile={rimImage} carFile={vehicleImage} />

              <div style={{ marginTop: '12px', paddingTop: '24px', borderTop: `1px solid ${C.lineSoft}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px', flexWrap: 'wrap' }}>
                <div>
                  <p style={{ fontSize: '15px', color: C.inkSoft, margin: '0 0 4px' }}>Total · {selectedPackage.name} package</p>
                  <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: '40px', letterSpacing: '-0.02em', lineHeight: 1, margin: 0 }}>R{selectedPackage.price}</p>
                  <p style={{ fontSize: '13px', color: C.inkSoft, margin: '8px 0 0' }}>Secure payment with PayFast. Card and EFT accepted.</p>
                </div>
                <button type="submit" disabled={sending} className="rv-btn rv-btn-primary" style={{ padding: '15px 30px', fontSize: '17px', width: isMobile ? '100%' : 'auto' }}>
                  {sending ? 'Securing your order…' : `Pay R${selectedPackage.price}`}
                </button>
              </div>
            </form>
          </div>
        </section>
      )}

      {/* Key facts */}
      <section style={{ backgroundColor: C.alt, padding: `${padY} ${padX}` }}>
        <div style={{ ...wrap('1080px'), textAlign: 'center' }}>
          <h2 style={headline(h2Size)}>Know before you buy.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, minmax(0,1fr))' : 'repeat(4, minmax(0,1fr))', gap: isMobile ? '36px 16px' : '24px', marginTop: isMobile ? '40px' : '64px' }}>
            {facts.map((f) => (
              <div key={f.k}>
                <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '34px' : '48px', letterSpacing: '-0.02em', lineHeight: 1.05, margin: 0 }}>{f.v}</p>
                <p style={{ fontSize: isMobile ? '15px' : '17px', color: C.inkSoft, margin: '8px 0 0', lineHeight: 1.35 }}>{f.k}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: `${padY} ${padX}` }}>
        <div style={wrap('1080px')}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '36px' : '56px' }}>
            <h2 style={headline(h2Size)}>How it works.</h2>
            <p style={sub()}>Three steps, all from your phone.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0,1fr)' : 'repeat(3, minmax(0,1fr))', gap: isMobile ? '14px' : '20px' }}>
            {steps.map((s) => (
              <div key={s.n} style={{ backgroundColor: C.alt, borderRadius: R.card, padding: isMobile ? '28px 26px' : '40px 34px', minHeight: isMobile ? 'auto' : '260px', display: 'flex', flexDirection: 'column' }}>
                <p aria-hidden="true" style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '48px' : '64px', lineHeight: 1, color: C.line, margin: '0 0 auto', paddingBottom: '28px' }}>{s.n}</p>
                <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '24px' : '28px', letterSpacing: '-0.015em', lineHeight: 1.15, margin: '0 0 10px' }}>{s.t}</p>
                <p style={{ fontSize: '17px', lineHeight: 1.47, color: C.inkSoft, margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" style={{ backgroundColor: C.alt, padding: `${padY} ${padX}` }}>
        <div style={wrap('1080px')}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '36px' : '56px' }}>
            <h2 style={headline(h2Size)}>Real results.</h2>
            <p style={sub()}>Customer cars, before and after. Drag across any photo.</p>
            <div style={{ marginTop: '18px' }}>
              <button onClick={openAllResults} className="rv-link">See all transformations</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'minmax(0,1fr)' : 'repeat(2, minmax(0,1fr))', gap: isMobile ? '14px' : '20px' }}>
            {PAIRS.map((pair) => (
              <TransformationCard key={pair.car} pair={pair} onOrder={handleStartNow} />
            ))}
          </div>
        </div>
      </section>

      {/* Statement */}
      <section id="about" style={{ backgroundColor: C.night, color: C.onNight, textAlign: 'center', padding: `${padY} ${padX}` }}>
        <div style={wrap('860px')}>
          <h2 style={headline(h2Size, C.onNight)}>Rims cost thousands. See them on your car first.</h2>
          <p style={{ ...sub(C.onNightSoft), maxWidth: '700px' }}>
            Rim Visualizer is a South African visualisation company. We give drivers the power to see their dream rims on their own vehicle before committing to a purchase — no guesswork, just confidence.
          </p>
          <div style={{ marginTop: '32px' }}>
            <button onClick={handleStartNow} className="rv-btn rv-btn-light" style={{ padding: '14px 26px', fontSize: '17px' }}>Start now</button>
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="support" style={{ padding: `${padY} ${padX}` }}>
        <div style={wrap('820px')}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '28px' : '44px' }}>
            <h2 style={headline(h2Size)}>Questions? Answers.</h2>
          </div>
          <div style={{ borderTop: `1px solid ${C.line}` }}>
            {faqs.map((item, i) => (
              <details key={item.q} className="rv-faq" open={i === 0} style={{ borderBottom: `1px solid ${C.line}` }}>
                <summary style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 0', cursor: 'pointer' }}>
                  <span style={{ flex: 1, fontSize: isMobile ? '18px' : '21px', fontWeight: 600, letterSpacing: '-0.01em' }}>{item.q}</span>
                  <span className="rv-plus" aria-hidden="true" style={{ fontSize: '28px', fontWeight: 300, lineHeight: 1, color: C.inkSoft, transition: 'transform .2s' }}>+</span>
                </summary>
                <p style={{ fontSize: '17px', lineHeight: 1.55, color: C.inkSoft, margin: '0 0 24px', maxWidth: '680px' }}>{item.a}</p>
              </details>
            ))}
          </div>

          <div style={{ marginTop: '48px', backgroundColor: C.alt, borderRadius: R.card, padding: isMobile ? '28px 22px' : '36px 40px', textAlign: 'center' }}>
            <p style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: isMobile ? '24px' : '28px', letterSpacing: '-0.015em', margin: '0 0 8px' }}>Still have questions?</p>
            <p style={{ fontSize: '17px', color: C.inkSoft, margin: '0 0 22px' }}>We usually reply within 24 hours.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="rv-btn rv-btn-primary" style={{ padding: '13px 24px', fontSize: '17px' }}>Email us</a>
            <p style={{ fontSize: '14px', color: C.inkSoft, margin: '14px 0 0' }}>{CONTACT_EMAIL}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: C.alt, padding: `${isMobile ? '28px' : '36px'} ${padX}`, fontSize: '12px', lineHeight: 1.5, color: C.inkSoft }}>
        <div style={wrap('980px')}>
          <p style={{ margin: '0 0 14px', paddingBottom: '14px', borderBottom: `1px solid ${C.line}` }}>
            Rim Visualizer is proudly South African. Payments are processed securely by PayFast. Visualisations are digital previews; final fitment depends on your vehicle and rim specifications.
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span>Copyright © {new Date().getFullYear()} Rim Visualizer. All rights reserved.</span>
            <span style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button onClick={openTerms} className="rv-footlink" style={{ background: 'none', border: 'none', padding: '0 4px', cursor: 'pointer', font: 'inherit', color: C.ink }}>Terms &amp; Conditions</button>
              <span aria-hidden="true" style={{ color: C.line }}>|</span>
              <button onClick={openTerms} className="rv-footlink" style={{ background: 'none', border: 'none', padding: '0 4px', cursor: 'pointer', font: 'inherit', color: C.ink }}>Privacy Policy</button>
              <span aria-hidden="true" style={{ color: C.line }}>|</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="rv-footlink" style={{ color: C.ink, textDecoration: 'none', padding: '0 4px' }}>Contact</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

const SHADOW_SOFT = '0 30px 60px rgba(0,0,0,0.10)';
