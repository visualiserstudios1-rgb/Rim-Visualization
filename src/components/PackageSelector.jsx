import React, { useState } from 'react';

export const PACKAGES = [
  {
    id: 1, name: 'Starter', price: '24.99', visuals: 1, mods: 1, tag: null,
    summary: 'Try one look on your car.',
    details: [
      '1 visualisation: a realistic image of your car fitted with your chosen rims.',
      '1 free modification: after you see your result, ask for one adjustment to it.',
      'Delivered to the email address you provide.',
    ],
    bestFor: 'Best if you already know the rim you want and just need to see it on your car.',
  },
  {
    id: 2, name: 'Standard', price: '49.99', visuals: 3, mods: 1, tag: 'Most popular',
    summary: 'Compare a few options side by side.',
    details: [
      '3 visualisations: see your car with up to 3 different rim options or angles.',
      '1 free modification: one adjustment to your favourite result.',
      'Delivered to the email address you provide.',
    ],
    bestFor: 'Best if you are choosing between a few rims and want to compare before buying.',
  },
  {
    id: 3, name: 'Pro', price: '129.99', visuals: 10, mods: 5, tag: 'Best value',
    summary: 'Explore everything, with room to refine.',
    details: [
      '10 visualisations: try many rim designs, angles or setups on your car.',
      '5 free modifications: refine your favourites until they look right.',
      'Delivered to the email address you provide.',
      'Lowest price per visualisation of all three packages.',
    ],
    bestFor: 'Best for enthusiasts, workshops or anyone who wants to explore many ideas.',
  },
];

const css = `
.pkg-wrap { margin: 8px 0 24px; }
.pkg-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: start; padding-top: 10px; }
.pkg-card {
  position: relative; background: #fff; border: 1px solid #d2d2d7; border-radius: 18px;
  transition: border-color .15s, box-shadow .15s, transform .15s;
}
.pkg-card:hover { border-color: #1d1d1f; }
.pkg-card.active { border-color: #1d1d1f; box-shadow: 0 0 0 1px #1d1d1f; background: #fff; }
.pkg-select {
  all: unset; box-sizing: border-box; display: block; width: 100%; cursor: pointer;
  padding: 22px 18px 14px; text-align: left; font-family: inherit;
}
.pkg-select:focus-visible { outline: 2px solid #1d1d1f; outline-offset: 3px; border-radius: 16px; }
.pkg-tag {
  position: absolute; top: -10px; left: 18px; background: #1d1d1f; color: #f5f5f7;
  font-family: inherit; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 980px; letter-spacing: -0.01em;
}
.pkg-name { font-family: inherit; font-size: 14px; font-weight: 600; color: #6e6e73; letter-spacing: 1px; }
.pkg-price { font-family: inherit; font-size: 34px; line-height: 1; font-weight: 600; letter-spacing: -0.02em; color: #1d1d1f; margin: 10px 0 6px; }
.pkg-summary { font-size: 14px; color: #6e6e73; margin: 0 0 12px; }
.pkg-line { font-size: 15px; color: #1d1d1f; margin: 4px 0; font-weight: 500; }
.pkg-check {
  position: absolute; top: 14px; right: 14px; width: 20px; height: 20px; border-radius: 50%;
  border: 1.5px solid #d2d2d7; display: flex; align-items: center; justify-content: center;
  font-size: 12px; color: #fff; pointer-events: none;
}
.pkg-card.active .pkg-check { background: #1d1d1f; border-color: #1d1d1f; }
.pkg-toggle {
  all: unset; box-sizing: border-box; cursor: pointer; width: 100%;
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px; border-top: 1px solid #e8e8ed; font-family: inherit;
  letter-spacing: -0.01em; font-size: 14px; font-weight: 400; color: #1d1d1f;
}
.pkg-toggle:focus-visible { outline: 2px solid #1d1d1f; outline-offset: -3px; }
.pkg-chevron { transition: transform .2s; font-size: 12px; }
.pkg-toggle[aria-expanded="true"] .pkg-chevron { transform: rotate(180deg); }
.pkg-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .25s ease; }
.pkg-panel.open { grid-template-rows: 1fr; }
.pkg-panel > div { overflow: hidden; }
.pkg-panel-inner { padding: 0 18px 18px; }
.pkg-list { margin: 0 0 10px; padding-left: 18px; font-size: 14px; color: #1d1d1f; line-height: 1.55; }
.pkg-list li { margin-bottom: 6px; }
.pkg-best { font-size: 13px; color: #6e6e73; background: #f5f5f7; border-radius: 12px; padding: 10px 12px; margin: 0; }
@media (max-width: 640px) { .pkg-grid { grid-template-columns: 1fr; gap: 20px; } }
@media (prefers-reduced-motion: reduce) { .pkg-panel, .pkg-chevron { transition: none; } }
`;

export default function PackageSelector({ selected, onSelect }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="pkg-wrap">
      <style>{css}</style>
      <div className="pkg-grid" role="radiogroup" aria-label="Choose your package">
        {PACKAGES.map((p) => {
          const active = selected === p.id;
          const open = openId === p.id;
          return (
            <div key={p.id} className={`pkg-card${active ? ' active' : ''}`}>
              {p.tag && <span className="pkg-tag">{p.tag}</span>}
              <span className="pkg-check">{active ? '✓' : ''}</span>

              <button
                type="button"
                role="radio"
                aria-checked={active}
                className="pkg-select"
                onClick={() => onSelect(p.id)}
              >
                <div className="pkg-name">{p.name}</div>
                <div className="pkg-price">R{p.price}</div>
                <p className="pkg-summary">{p.summary}</p>
                <div className="pkg-line">{p.visuals} {p.visuals === 1 ? 'Visualisation' : 'Visualisations'}</div>
                <div className="pkg-line">{p.mods} free {p.mods === 1 ? 'modification' : 'modifications'}</div>
              </button>

              <button
                type="button"
                className="pkg-toggle"
                aria-expanded={open}
                aria-controls={`pkg-panel-${p.id}`}
                onClick={() => setOpenId(open ? null : p.id)}
              >
                <span>What's included</span>
                <span className="pkg-chevron" aria-hidden="true">▼</span>
              </button>

              <div id={`pkg-panel-${p.id}`} className={`pkg-panel${open ? ' open' : ''}`}>
                <div>
                  <div className="pkg-panel-inner">
                    <ul className="pkg-list">
                      {p.details.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                    <p className="pkg-best">{p.bestFor}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
