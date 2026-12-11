import type { BusinessInfo, FaqItem, GalleryCategory, GalleryItem } from '../config/siteContent';

export interface EnquiryFormInput {
  name: string;
  phone: string;
  service: string;
  message: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormInput, string>>;
}

export interface WhatsAppLinkResult {
  configured: boolean;
  url: string;
  prefilledMessage: string;
}

/**
 * Validates contact and membership enquiry inputs.
 * Accepts Nepal local/mobile numbers and standard international formats (7-15 digits).
 */
export function validateEnquiryForm(input: EnquiryFormInput): EnquiryValidationResult {
  const errors: Partial<Record<keyof EnquiryFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedPhone = input.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedPhone) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  } else if (!/^[+\d\s()-]+$/.test(trimmedPhone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits, e.g. +977 98XXXXXXXX).';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select an interested service or membership plan.';
  }

  if (input.message.trim().length > 600) {
    errors.message = 'Message must be 600 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a safe WhatsApp deep-link when an official number is configured in siteContent.
 * Returns configured: false when the official phone placeholder has not been replaced yet.
 */
export function buildWhatsAppEnquiryUrl(
  rawWhatsappNumber: string,
  prefilledMessage: string,
): WhatsAppLinkResult {
  const cleanDigits = rawWhatsappNumber.replace(/\D/g, '');
  const trimmedMsg = prefilledMessage.trim();

  if (cleanDigits.length < 7) {
    return {
      configured: false,
      url: '#contact',
      prefilledMessage: trimmedMsg,
    };
  }

  const encoded = encodeURIComponent(trimmedMsg);
  return {
    configured: true,
    url: `https://wa.me/${cleanDigits}?text=${encoded}`,
    prefilledMessage: trimmedMsg,
  };
}

/**
 * Filters gym gallery items by selected category.
 */
export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

/**
 * Clamps comparison slider percentage between 5% and 95% for crisp visual handles.
 */
export function clampSliderPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(5, Math.min(95, Math.round(value)));
}

/**
 * Frame-rate independent exponential damping for smooth 3D camera & object transitions.
 */
export function dampValue(
  current: number,
  target: number,
  lambda: number,
  deltaSeconds: number,
): number {
  const safeDelta = Math.max(0, Math.min(deltaSeconds, 0.1));
  const factor = 1 - Math.exp(-lambda * safeDelta);
  return current + (target - current) * factor;
}

/**
 * Generates Schema.org JSON-LD graph covering SportsActivityLocation / LocalBusiness,
 * Organization, FAQPage, and BreadcrumbList without fabricated ratings or contact data.
 */
export function generateStructuredData(
  business: BusinessInfo,
  faqs: FaqItem[],
  siteOrigin: string,
) {
  const normalizedOrigin = siteOrigin.replace(/\/+$/, '');
  const hasRealPhone =
    Boolean(business.phoneDisplay) && !business.phoneDisplay.includes('[INSERT');

  const localBusiness: Record<string, unknown> = {
    '@type': ['SportsActivityLocation', 'HealthClub', 'LocalBusiness'],
    '@id': `${normalizedOrigin}/#gym`,
    name: business.name,
    description:
      '365 Wellness Gym in Damak, Jhapa, Nepal — strength training, bodybuilding, cardio, personal training, and fitness.',
    slogan: business.slogan,
    url: normalizedOrigin,
    image: `${normalizedOrigin}/src/assets/images/hero_bodybuilder_1795105581586.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.city,
      addressRegion: business.district,
      addressCountry: 'NP',
    },
    areaServed: [
      { '@type': 'City', name: 'Damak' },
      { '@type': 'AdministrativeArea', name: 'Jhapa' },
    ],
  };

  const sameAs = [
    business.socials.instagram,
    business.socials.facebook,
    business.socials.tiktok,
    business.socials.youtube,
  ].filter((url) => url.startsWith('https://'));

  if (hasRealPhone) {
    localBusiness.telephone = business.phoneDisplay;
  }

  if (sameAs.length > 0) {
    localBusiness.sameAs = sameAs;
  }

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${normalizedOrigin}/#organization`,
    name: business.name,
    url: normalizedOrigin,
    slogan: business.slogan,
  };

  if (sameAs.length > 0) {
    organization.sameAs = sameAs;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      localBusiness,
      organization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: normalizedOrigin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Training & Membership',
            item: `${normalizedOrigin}/#membership`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
