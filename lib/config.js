/** Book-specific settings. The other MecMath editions define the same keys. */
export default {
  srcRoot: 'mecmath-trigonometry',
  masterTex: 'trigbook.tex',
  masterBase: 'trigbook',
  bookTitle: 'Trigonometry',
  keywords: 'Trigonometry, Mathematics, Open Textbook, Michael Corral',
  tagline: 'An Open Textbook (Michael Corral)',
  description:
    'Trigonometry by Michael Corral is an open textbook covering right triangle ' +
    'trigonometry, general triangles, identities, radian measure, graphing and ' +
    'inverse functions, and additional topics.',
  pdfPrefix: 'trig',
  pageFloor: 30,
  // Known renderer gaps tolerated by scripts/verify-build.js.
  maxWarnings: 0,
  maxUnknownConstructs: 0,
  sourceUrl: 'https://www.mecmath.net/trig/',
  sourceLabel: 'mecmath.net/trig',
  license: 'CC-BY-SA-4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  licenseLabel: 'Creative Commons Attribution-ShareAlike 4.0 International',
};
