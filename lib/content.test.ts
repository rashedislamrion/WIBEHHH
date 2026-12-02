import test from 'node:test';
import assert from 'node:assert/strict';
import { CHECKOUT_URL, SITE_METADATA } from './config';
import { PAGE_CONTENT } from './content';
import { generateStarfield } from './stars';

test('config provides valid checkout URL and complete SEO metadata', () => {
  assert.equal(typeof CHECKOUT_URL, 'string');
  assert.ok(CHECKOUT_URL.length > 0);
  assert.match(SITE_METADATA.title, /PEPTIQUES/i);
  assert.match(SITE_METADATA.title, /HARITAKI/i);
  assert.ok(SITE_METADATA.description.length > 40);
});

test('systems section contains four cards with alternating lavender and plum tones', () => {
  const { cards } = PAGE_CONTENT.systems;
  assert.equal(cards.length, 4);
  assert.deepEqual(
    cards.map((c) => c.title),
    [
      'Your Sleep.',
      'Your Dreams.',
      'Your Circadian Rhythm.',
      'Your Inner Knowing.',
    ]
  );
  assert.deepEqual(
    cards.map((c) => c.tone),
    ['lavender', 'plum', 'lavender', 'plum']
  );
});

test('blood-brain barrier mechanism strip has exactly six labeled items', () => {
  const { mechanismIcons } = PAGE_CONTENT.bloodBrainBarrier;
  assert.equal(mechanismIcons.length, 6);
  for (const item of mechanismIcons) {
    assert.ok(item.label.trim().length > 0);
  }
});

test('all required pull-quotes, brand strings, and image paths are populated', () => {
  assert.equal(PAGE_CONTENT.brand.house, 'PEPTIQUES');
  assert.equal(PAGE_CONTENT.brand.product, 'HARITAKI');
  assert.equal(
    PAGE_CONTENT.calcification.pullQuote,
    'The organ did not fail. It got buried.'
  );
  assert.equal(
    PAGE_CONTENT.productClosing.pullQuote,
    'That is what happens when something the size of a rice grain starts doing its job again.'
  );
  assert.ok(PAGE_CONTENT.hero.brainImage.src.startsWith('/images/'));
  assert.ok(PAGE_CONTENT.calcification.brainImage.src.startsWith('/images/'));
  assert.ok(PAGE_CONTENT.calcification.lifestyleImage.src.startsWith('/images/'));
  assert.ok(PAGE_CONTENT.productClosing.productImage.src.startsWith('/images/'));
  assert.ok(PAGE_CONTENT.productClosing.sleepingImage.src.startsWith('/images/'));
});

test('generateStarfield is deterministic and stays within safe viewport bounds', () => {
  const firstRun = generateStarfield(40, 10817);
  const secondRun = generateStarfield(40, 10817);
  assert.deepEqual(firstRun, secondRun);
  assert.equal(firstRun.length, 40);

  for (const star of firstRun) {
    assert.ok(star.xPercent >= 2 && star.xPercent <= 98);
    assert.ok(star.yPercent >= 1 && star.yPercent <= 99);
    assert.ok(star.sizePx >= 1 && star.sizePx <= 3.5);
    assert.ok(star.opacity >= 0.15 && star.opacity <= 0.65);
  }
});
