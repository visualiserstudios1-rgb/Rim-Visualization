// src/pages/TermsPage.js

import { NavBar, DropdownMenu, SearchBar } from '../components/NavBar';
import { C, FONT, DISPLAY, R, specLabel } from '../theme';
import { IconMail } from '../components/icons';
import { PACKAGES } from '../components/PackageSelector';
import { buildMenuItems, buildSearchTargets } from './ThreeDPage';

const SECTIONS = [
  { title: '1. Overview', content: `Rim Visualizer ("we", "us", "our") is an online visualisation service that creates digital images showing how selected rims will appear on a customer's vehicle. By submitting an order and completing payment, you agree to be bound by these Terms and Conditions. These terms apply to all customers worldwide.` },
  { title: '2. The Service', content: `Rim Visualizer provides a digital rim visualisation service. Upon receiving your payment, uploaded images, and rim specifications, our team will produce a professionally edited visualisation image showing your chosen rims fitted to your vehicle. The visualisation is a digital representation intended to give you a realistic preview — it is not a guarantee of exact appearance once physical rims are installed, as lighting, camera angle, and vehicle condition may affect the final look.` },
  { title: '3. Pricing', content: `We offer three packages: ${PACKAGES.map((p) => `${p.name} (R${p.price}) includes ${p.visuals} ${p.visuals === 1 ? 'visualisation' : 'visualisations'} and ${p.mods} free ${p.mods === 1 ? 'modification' : 'modifications'}`).join('; ')}. All prices are in South African Rand (ZAR). Pricing is subject to change at any time. Orders are charged at the price displayed at the time of submission. All payments are processed securely through PayFast.` },
  { title: '4. Turnaround Time', content: `We usually deliver your completed visualisation within 3 hours of receiving your payment and uploaded images, and no later than 24 hours. Delivery may take longer if we need to ask you for better images (see section 7). Your visualisation will be sent to the email address provided at checkout. Rim Visualizer is not liable for delays caused by incorrect email addresses provided by the customer.` },
  { title: '5. Refund Policy', content: `All payments are non-refundable once your order has been submitted and payment has been processed. This is because work begins on your visualisation immediately after payment is confirmed. If you are not satisfied with your visualisation, you can use the free modifications included in your package (see section 6). To request a modification, reply to your confirmation email with details of what you would like changed.` },
  { title: '6. Free Modifications', content: `Every package includes free modifications: ${PACKAGES.map((p) => `${p.mods} with ${p.name}`).join(', ')}. If you are unhappy with a result, contact us at visualiserstudios1@gmail.com within 7 days of receiving your visualisation. Please describe clearly what changes you require. We will deliver the modified visualisation within 48 hours. Modifications beyond those included in your package may be subject to a fee at our discretion.` },
  { title: '7. Image Requirements', content: `You are responsible for uploading clear, well-lit images of your vehicle and the rim you wish to visualise. Images must be in JPG or PNG format and must not exceed 35MB. Rim Visualizer reserves the right to request replacement images if the quality is insufficient to produce a professional result. We will contact you by email if this is the case.` },
  { title: '8. Intellectual Property', content: `The completed visualisation image produced by Rim Visualizer is for your personal use only. You may share it on personal social media accounts. You may not resell, redistribute, or use the visualisation for commercial purposes without written permission from Rim Visualizer. Rim Visualizer retains the right to use completed visualisations as portfolio examples and marketing material unless you request otherwise in writing.` },
  { title: '9. Privacy', content: `We collect your name, email address, phone number, and uploaded images solely for the purpose of fulfilling your order. Your personal information will not be sold or shared with third parties. Uploaded images are stored securely and automatically deleted after 15 days. Payments are processed by PayFast and we do not store any card or banking details.` },
  { title: '10. Limitation of Liability', content: `Rim Visualizer provides a digital visualisation service only. We are not liable for any purchasing decisions made based on the visualisation. The visualisation is a preview tool and does not constitute professional automotive advice. Our total liability in any circumstance shall not exceed the amount paid for the order in question.` },
  { title: '11. Changes to These Terms', content: `Rim Visualizer reserves the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated date. Continued use of the service after changes are posted constitutes acceptance of the new terms.` },
  { title: '12. Contact', content: `For any questions regarding these Terms and Conditions, please contact us at visualiserstudios1@gmail.com. We aim to respond within 24 hours.` },
];

export function TermsPage({ isMobile, isTablet, setPage, menuOpen, setMenuOpen, searchOpen, setSearchOpen, searchText, setSearchText, scrollTo, handleStartNow }) {
  const sectionPadding = isMobile ? '40px 16px' : isTablet ? '60px 32px' : '80px 24px';

  const onSelect      = (target) => { target.action(); setSearchOpen(false); setSearchText(''); };
  const menuItems     = buildMenuItems({ setPage, setMenuOpen, handleStartNow, scrollTo });
  const searchTargets = buildSearchTargets({ setPage, setMenuOpen, handleStartNow, scrollTo });

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: C.canvas, color: C.ink, fontFamily: FONT }}>
      {searchOpen && <SearchBar searchText={searchText} setSearchText={setSearchText} searchTargets={searchTargets} onSelect={onSelect} onClose={() => { setSearchOpen(false); setSearchText(''); }} />}
      <NavBar isMobile={isMobile} menuOpen={menuOpen} onStart={handleStartNow} onHome={() => { setPage('home'); setMenuOpen(false); }} onSearch={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }} onMenu={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }} />
      {menuOpen && <DropdownMenu isMobile={isMobile} items={menuItems} />}
      {(menuOpen || searchOpen) && <div onClick={() => { setMenuOpen(false); setSearchOpen(false); }} style={{ position: 'fixed', inset: 0, zIndex: 99, background: 'transparent' }} />}

      <div style={{ paddingTop: '52px' }}>
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: isMobile ? '40px 16px 0' : '72px 24px 0' }}>
          <p style={{ ...specLabel(C.inkSoft), fontSize: '19px', margin: '0 0 10px' }}>Legal</p>
          <h1 style={{ fontFamily: DISPLAY, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.07, color: C.ink, fontSize: isMobile ? '40px' : '64px', margin: 0 }}>
            Terms &amp; Conditions.
          </h1>
          <p style={{ ...specLabel(C.inkMute), margin: '18px 0 0' }}>Last updated: November 2026</p>
        </div>

        <div style={{ maxWidth: '760px', margin: '0 auto', padding: sectionPadding }}>
          <div style={{ backgroundColor: C.alt, borderRadius: R.tile, padding: '20px 24px', marginBottom: '28px' }}>
            <p style={{ fontSize: '15px', color: C.ink, lineHeight: 1.7, margin: 0 }}>
              Please read these Terms and Conditions carefully before using Rim Visualizer. By placing an order you confirm that you have read, understood, and agree to these terms.
            </p>
          </div>

          <div style={{ borderTop: `1px solid ${C.ink}` }}>
            {SECTIONS.map((s, i) => (
              <div key={i} style={{ padding: isMobile ? '22px 0' : '28px 0', borderBottom: `1px solid ${C.line}` }}>
                <h2 style={{ fontFamily: DISPLAY, fontSize: isMobile ? '20px' : '24px', fontWeight: 600, letterSpacing: '-0.01em', color: C.ink, margin: '0 0 10px', lineHeight: 1.2 }}>{s.title}</h2>
                <p style={{ fontSize: isMobile ? '15px' : '16px', color: C.inkSoft, lineHeight: 1.7, margin: 0 }}>{s.content}</p>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: C.night, borderRadius: R.card, padding: '32px', textAlign: 'center', marginTop: '36px' }}>
            <p style={{ color: C.onNight, fontFamily: DISPLAY, fontSize: '28px', fontWeight: 600, letterSpacing: '-0.015em', margin: '0 0 6px' }}>Questions about our terms?</p>
            <p style={{ color: C.onNightSoft, fontSize: '15px', margin: '0 0 20px' }}>We are happy to clarify anything.</p>
            <a href="mailto:visualiserstudios1@gmail.com" className="rv-btn rv-btn-light" style={{ fontSize: '17px', padding: '13px 24px' }}>
              <IconMail size={15} color="#1d1d1f" />
              Email us
            </a>
          </div>
        </div>

        <footer style={{ backgroundColor: C.canvas, borderTop: `1px solid ${C.lineSoft}`, padding: isMobile ? '24px 16px' : '32px 40px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', alignItems: 'center', fontSize: '12px', color: C.inkSoft }}>
            <span>Copyright © {new Date().getFullYear()} Rim Visualizer. All rights reserved.</span>
            <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <button onClick={() => setPage('home')} style={{ background: 'none', border: 'none', color: C.ink, fontSize: '12px', cursor: 'pointer', padding: '4px', fontFamily: 'inherit' }}>Home</button>
              <span style={{ color: C.line }}>|</span>
              <a href="mailto:visualiserstudios1@gmail.com" style={{ color: C.ink, fontSize: '12px', padding: '4px', textDecoration: 'none' }}>Contact</a>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
