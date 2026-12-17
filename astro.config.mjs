// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// URLs from the previous version of the site keep working.
const redirects = {
  '/about': '/',
  '/robotics': '/robotics/i',
  '/robotics-course': '/robotics/i',
  '/projects/robotics': '/robotics/i',
  '/projects/test-board': '/robotics/i/test-board',
  '/projects/minibot': '/robotics/i/minibot',
  '/certifications': '/robotics/i',
  '/certifications/osha-10': '/robotics/i/osha-10',
  '/certifications/nc3-mechatronics': '/robotics/i/nc3-mechatronics',
  '/certifications/onshape': '/robotics/i/onshape',
  '/robotics-ii': '/robotics/ii/q1',
  '/aden-course': '/aden',
  '/projects/aden': '/aden',
  '/projects/aden/expression-evaluator': '/aden/expression-evaluator',
  '/projects/aden/elevator': '/aden/elevator',
  '/projects/aden/huffman-compression': '/aden/huffman-compression',
  '/projects/aden/hashes': '/aden/hashes',
  '/projects/aden/rslk': '/aden/rslk',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://arnavkrishnan.github.io',
  output: 'static',
  // Keep the whitespace between inline tags (e.g. "Email: <a>"), as Astro 5 did.
  compressHTML: false,
  redirects,
  integrations: [react(), sitemap()],
});
