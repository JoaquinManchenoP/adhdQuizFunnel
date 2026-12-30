/* The pictures of the sub quizzes: ready-made SVG files in assets/quiz-art,
   drawn in the guides' style by scripts/build-quiz-art.py. Each skill has
   three versions, and the score picks one. */

import { ALT } from './art-alt.js';

export const LEVEL_COLOR = { low: '#7FCDB5', moderate: '#F5C22E', high: '#FF9B85' };
const STEP = { low: 0, moderate: 1, high: 2 };
const WIDE = { 'growth-hidden': 300, 'relationships-hidden': 300, 'emotions-hidden': 380, 'executive-hidden': 400 };

const img = (name, w, h, alt, cls = '') => `<img class="ex-art ${cls}" src="assets/quiz-art/${name}.svg" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;

export const scene = (quiz) => (s) => { const name = `${quiz}-${s.key}`; const h = WIDE[name]; return img(`${name}-${STEP[s.level]}`, h ? 650 : 400, h || 300, ALT[name][STEP[s.level]]); };
export const hero = (quiz) => () => `<img class="ex-hero-scene" src="assets/quiz-art/${quiz}-hero.svg" width="400" height="300" alt="">`;
export const faceOf = (key) => img(`face-${key}`, 200, 200, '', 'round');
export const twenty = (n) => img(`twenty-${n}`, 564, 464, '');
