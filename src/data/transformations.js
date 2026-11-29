// src/data/transformations.js — real before/after pairs, shared by the homepage and Transformations page.
// URLs use imgur's "h" (1024px) size: ~90-190KB each instead of 1.3-3MB originals, much faster on mobile data.
// `focus` is the CSS object-position used when the photo is cropped to 4:3, so the wheels stay in frame.

export const PAIRS = [
  { before: 'https://i.imgur.com/rQ33C2jh.jpeg', after: 'https://i.imgur.com/uqinPfyh.jpg', car: 'Toyota Corolla',  rim: '16" Chrome',       focus: 'center 70%' },
  { before: 'https://i.imgur.com/FHTJy5th.jpeg', after: 'https://i.imgur.com/f2jT8fmh.jpg', car: 'Toyota Auris',    rim: '16" Chrome',       focus: 'center 60%' },
  { before: 'https://i.imgur.com/aXUEiWbh.jpeg', after: 'https://i.imgur.com/Irra7Amh.jpg', car: 'Volkswagen Golf', rim: '17" BBS BLK Face', focus: 'center 66%' },
  { before: 'https://i.imgur.com/wGvD3qMh.jpeg', after: 'https://i.imgur.com/IkjvnGXh.jpg', car: 'Suzuki Ertiga',   rim: '16" White Steel',  focus: 'center 75%' },
];

// Corolla side profile: front wheel shows the new rim, rear wheel the stock one, with the slider in the middle.
export const HERO_PAIR = { ...PAIRS[0], ratio: '1248 / 848' };
