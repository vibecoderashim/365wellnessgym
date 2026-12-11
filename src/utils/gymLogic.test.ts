import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppEnquiryUrl,
  clampSliderPercent,
  dampValue,
  filterGalleryItems,
  generateStructuredData,
  validateEnquiryForm,
} from './gymLogic';
import { SITE_CONTENT } from '../config/siteContent';

test('validateEnquiryForm rejects empty or invalid fields', () => {
  const emptyResult = validateEnquiryForm({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.service);

  const badPhone = validateEnquiryForm({
    name: 'Aarav Thapa',
    phone: '123',
    service: 'Strength Training',
    message: 'Interested in morning sessions.',
  });
  assert.equal(badPhone.valid, false);
  assert.ok(badPhone.errors.phone);
});

test('validateEnquiryForm accepts valid Nepal mobile numbers and messages', () => {
  const validResult = validateEnquiryForm({
    name: 'Aarav Thapa',
    phone: '+977 9812345678',
    service: 'Standard Membership',
    message: 'Looking for strength and bodybuilding guidance in Damak.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildWhatsAppEnquiryUrl handles unconfigured placeholder safely and builds valid wa.me links when configured', () => {
  const unconfigured = buildWhatsAppEnquiryUrl('', 'Hello 365 Wellness Gym');
  assert.equal(unconfigured.configured, false);
  assert.equal(unconfigured.url, '#contact');

  const configured = buildWhatsAppEnquiryUrl('+977 980-123-4567', 'Join 365 Wellness Gym');
  assert.equal(configured.configured, true);
  assert.equal(
    configured.url,
    'https://wa.me/9779801234567?text=Join%20365%20Wellness%20Gym',
  );
});

test('filterGalleryItems filters accurately by category', () => {
  const allItems = filterGalleryItems(SITE_CONTENT.gallery, 'All');
  assert.equal(allItems.length, SITE_CONTENT.gallery.length);

  const strengthItems = filterGalleryItems(SITE_CONTENT.gallery, 'Strength');
  assert.ok(strengthItems.length > 0);
  assert.ok(strengthItems.every((item) => item.category === 'Strength'));
});

test('clampSliderPercent and dampValue enforce safe numeric bounds', () => {
  assert.equal(clampSliderPercent(-10), 5);
  assert.equal(clampSliderPercent(120), 95);
  assert.equal(clampSliderPercent(Number.NaN), 50);

  const next = dampValue(0, 10, 8, 0.05);
  assert.ok(next > 0 && next < 10);
});

test('generateStructuredData outputs valid LocalBusiness, Organization, FAQPage, and BreadcrumbList with configured telephone and omits placeholder telephone', () => {
  const schema = generateStructuredData(
    SITE_CONTENT.business,
    SITE_CONTENT.faqs,
    'https://365wellnessgym.com',
  );
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@graph'].length, 4);

  const gymNode = schema['@graph'][0] as Record<string, unknown>;
  assert.equal(gymNode.name, '365 WELLNESS GYM');
  assert.equal(gymNode.telephone, '9718090890');
  assert.deepEqual(gymNode.sameAs, [
    'https://www.instagram.com/365wellnessgym/',
    'https://www.facebook.com/365wellnessgym/',
    'https://www.tiktok.com/@365wellnessgym',
  ]);

  const orgNode = schema['@graph'][1] as Record<string, unknown>;
  assert.deepEqual(orgNode.sameAs, [
    'https://www.instagram.com/365wellnessgym/',
    'https://www.facebook.com/365wellnessgym/',
    'https://www.tiktok.com/@365wellnessgym',
  ]);

  const faqNode = schema['@graph'][3] as { mainEntity: unknown[] };
  assert.equal(faqNode.mainEntity.length, 9);

  const placeholderSchema = generateStructuredData(
    { ...SITE_CONTENT.business, phoneDisplay: '[INSERT OFFICIAL PHONE NUMBER]' },
    SITE_CONTENT.faqs,
    'https://365wellnessgym.com',
  );
  const placeholderGymNode = placeholderSchema['@graph'][0] as Record<string, unknown>;
  assert.equal('telephone' in placeholderGymNode, false);
});

test('SITE_CONTENT preserves exact Grand Opening promo wording, tagline, slogan, and 6-tier Rs. fee structure', () => {
  assert.equal(SITE_CONTENT.business.slogan, 'Strong Body • Strong Mind • Better Life');
  assert.equal(SITE_CONTENT.business.secondaryCampaign, 'Stronger Today, Healthier Tomorrow');

  assert.equal(SITE_CONTENT.grandOpening.offerHeadline, '15 days admission free');
  assert.equal(SITE_CONTENT.grandOpening.urgencyCallout, 'Hurry up!');
  assert.equal(SITE_CONTENT.grandOpening.lastDateLabel, 'Last date: 15 days');
  assert.equal(SITE_CONTENT.grandOpening.closingCallout, 'Don’t miss out!');

  const priceMap = Object.fromEntries(
    SITE_CONTENT.memberships.map((plan) => [plan.name, plan.priceDisplay]),
  );
  assert.deepEqual(priceMap, {
    Monthly: 'Rs. 2,500',
    '3 Months': 'Rs. 6,000',
    '6 Months': 'Rs. 9,000',
    '1 Year': 'Rs. 12,000',
    Lifetime: 'Rs. 65,000',
    'Couple Lifetime': 'Rs. 90,000',
  });
});
