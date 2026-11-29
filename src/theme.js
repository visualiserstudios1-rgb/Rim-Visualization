// src/theme.js — one place for the site's colours, type and shapes.
//
// Direction: apple.com. Black, white and greys only — no bright colours. The car photos are the only colour
// on the page. Calm semibold headlines, lots of space, sections alternating white and light grey,
// black pill buttons. (Token names are kept from earlier versions so every component picks this up.)

export const C = {
  canvas:        '#ffffff', // main page background
  alt:           '#f5f5f7', // alternating section background (Apple's light grey)
  surface:       '#ffffff', // cards on grey sections
  ink:           '#1d1d1f', // headings, body text, buttons
  inkSoft:       '#6e6e73', // secondary text (4.6:1 on #f5f5f7, 5.1:1 on white)
  inkMute:       '#6e6e73', // captions — kept equal to inkSoft so small text always passes contrast
  line:          '#d2d2d7',
  lineSoft:      '#e8e8ed',

  accent:        '#1d1d1f', // "accent" is now black: buttons, selected states, focus rings
  accentHover:   '#000000',
  accentTint:    '#f5f5f7',
  accentOnNight: '#f5f5f7',

  night:         '#000000', // Apple's black sections
  nightLine:     '#333336',
  onNight:       '#f5f5f7',
  onNightSoft:   '#a1a1a6',

  danger:        '#b3261e', // form errors only
};

// System fonts, like apple.com: SF Pro on iPhone and Mac, Segoe on Windows, Roboto on Android. No web fonts to load.
export const FONT    = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif';
export const DISPLAY = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif';
export const MONO    = FONT;

export const R = { card: '22px', inner: '14px', tile: '18px', input: '12px', pill: '980px' };

export const SHADOW = {
  card: 'none',
  lift: '0 30px 60px rgba(0,0,0,0.12)',
};

// Small grey label (eyebrows, captions)
export const specLabel = (color = C.inkSoft) => ({
  fontFamily: FONT, fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em', textTransform: 'none', color,
});
