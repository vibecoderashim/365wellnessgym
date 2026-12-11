export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  focus: string;
  image: string;
  imageAlt: string;
}

export interface FacilityItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  durationLabel: string;
  tierLabel: string;
  priceDisplay: string;
  effectiveNote: string;
  category: 'standard' | 'lifetime';
  featured?: boolean;
  accent?: 'yellow' | 'red';
  summary: string;
  features: string[];
}

export interface GrandOpeningPromo {
  eyebrow: string;
  offerHeadline: string;
  urgencyCallout: string;
  lastDateLabel: string;
  closingCallout: string;
  bannerImage: string;
  bannerAlt: string;
}

export interface TrainerSlot {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  philosophy: string;
  image: string;
  imageAlt: string;
  isEditableSlot: boolean;
}

export interface TransformationSlot {
  id: string;
  title: string;
  focusArea: string;
  timelineNote: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  isEditableSlot: boolean;
}

export type GalleryCategory = 'All' | 'Interior' | 'Strength' | 'Athletes' | 'Conditioning';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface TestimonialSlot {
  id: string;
  memberName: string;
  journeyFocus: string;
  experienceNote: string;
  quote: string;
  isEditableSlot: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessInfo {
  name: string;
  slogan: string;
  secondaryCampaign: string;
  city: string;
  district: string;
  country: string;
  locationLabel: string;
  /** Replace with verified official phone number once confirmed */
  phoneDisplay: string;
  /** Digits only with country code (e.g. "97798XXXXXXXX") when configured */
  whatsappNumber: string;
  /** Replace with verified opening hours once confirmed */
  openingHours: string;
  /** Replace with verified Google Maps share URL once confirmed */
  googleMapsUrl: string;
  /** Optional: drop in an official uploaded logo URL to replace the vector brand crest */
  customLogoUrl: string | null;
  socials: {
    facebook: string;
    instagram: string;
    tiktok: string;
    youtube: string;
    googleMaps: string;
  };
}

export const IMAGES = {
  heroBodybuilder: '/src/assets/images/hero_bodybuilder_1795105581586.jpg',
  grandOpeningPromo: '/src/assets/images/grand_opening_promo_1797003085139.jpg',
  aboutAthlete: '/src/assets/images/about_athlete_1795105582742.jpg',
  strengthBarbell: '/src/assets/images/strength_barbell_1795105582860.jpg',
  bodybuildingCables: '/src/assets/images/bodybuilding_cables_1795105583588.jpg',
  facilityGymFloor: '/src/assets/images/facility_gym_floor_1795105583707.jpg',
  cardioDarkStudio: '/src/assets/images/cardio_dark_studio_1795105582500.jpg',
} as const;

export const SITE_CONTENT = {
  business: {
    name: '365 WELLNESS GYM',
    slogan: 'Strong Body • Strong Mind • Better Life',
    secondaryCampaign: 'Stronger Today, Healthier Tomorrow',
    city: 'Damak',
    district: 'Jhapa',
    country: 'Nepal',
    locationLabel: 'Damak, Jhapa, Nepal',
    phoneDisplay: '9718090890',
    whatsappNumber: '9779718090890',
    openingHours: '[INSERT VERIFIED OPENING HOURS]',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=365+Wellness+Gym+Damak+Jhapa+Nepal',
    customLogoUrl: null,
    socials: {
      facebook: 'https://www.facebook.com/365wellnessgym/',
      instagram: 'https://www.instagram.com/365wellnessgym/',
      tiktok: 'https://www.tiktok.com/@365wellnessgym',
      youtube: '',
      googleMaps:
        'https://www.google.com/maps/search/?api=1&query=365+Wellness+Gym+Damak+Jhapa+Nepal',
    },
  } as BusinessInfo,

  navigation: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'FACILITIES', href: '#facilities' },
    { label: 'TRAINING', href: '#training' },
    { label: 'MEMBERSHIP', href: '#membership' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CONTACT', href: '#contact' },
  ] as NavLinkItem[],

  hero: {
    topLabel: '365 WELLNESS GYM | DAMAK, NEPAL',
    primaryHeadlineLines: ['BUILD THE BODY.', 'MASTER THE MIND.'],
    alternateHeadlineLines: ['STRONGER', 'EVERY', 'SINGLE DAY.'],
    supportingText:
      'Your journey to strength, confidence, and a healthier lifestyle begins here.',
    primaryCta: 'START YOUR TRANSFORMATION',
    secondaryCta: 'EXPLORE OUR GYM',
  },

  about: {
    kicker: 'ABOUT 365 WELLNESS GYM',
    headingLines: ['MORE THAN A GYM.', 'A LIFESTYLE.'],
    paragraphs: [
      'At 365 Wellness Gym, fitness is more than lifting weights. It is about building discipline, confidence, strength, and a healthier lifestyle.',
      'Whether your goal is bodybuilding, weight loss, muscle building, strength development, or overall wellness, we are here to support your transformation.',
    ],
    pillars: [
      { title: 'Disciplined Environment', detail: 'Focused training atmosphere built for consistency.' },
      { title: 'Structured Progression', detail: 'Support for beginners, lifters, and dedicated athletes.' },
      { title: 'Community in Damak', detail: 'Welcoming local fitness culture across Jhapa.' },
    ],
    cta: 'DISCOVER 365',
    image: IMAGES.aboutAthlete,
    imageAlt: 'Athlete preparing with wrist wraps inside dark strength training studio',
  },

  services: [
    {
      id: 'strength-training',
      number: '01',
      title: 'STRENGTH TRAINING',
      description:
        'Build strength, improve performance, and develop your physique through structured resistance training.',
      focus: 'Compound Lifts · Progressive Overload',
      image: IMAGES.strengthBarbell,
      imageAlt: 'Knurled Olympic barbell loaded with iron weight plates on dark lifting platform',
    },
    {
      id: 'bodybuilding',
      number: '02',
      title: 'BODYBUILDING',
      description:
        'Train for muscle development, symmetry, strength, and physique transformation.',
      focus: 'Hypertrophy · Symmetry · Conditioning',
      image: IMAGES.bodybuildingCables,
      imageAlt: 'Muscular athlete performing heavy cable crossover in dark bodybuilding gym',
    },
    {
      id: 'weight-management',
      number: '03',
      title: 'WEIGHT MANAGEMENT',
      description:
        'Work toward your fitness goals through regular exercise and sustainable training habits.',
      focus: 'Fat Loss · Metabolic Consistency',
      image: IMAGES.cardioDarkStudio,
      imageAlt: 'Dark conditioning and cardio training studio with curved treadmills and rowers',
    },
    {
      id: 'cardio-training',
      number: '04',
      title: 'CARDIO TRAINING',
      description:
        'Improve cardiovascular endurance, stamina, and overall health.',
      focus: 'Stamina · Endurance · Heart Health',
      image: IMAGES.facilityGymFloor,
      imageAlt: 'Wide training floor with organized workout stations and dark architectural lighting',
    },
    {
      id: 'personal-training',
      number: '05',
      title: 'PERSONAL TRAINING',
      description:
        'Receive professional guidance, workout planning, and personalized training support.',
      focus: '1-on-1 Coaching · Form & Accountability',
      image: IMAGES.aboutAthlete,
      imageAlt: 'Focused athlete wrapping wrists before a guided personal training session',
    },
    {
      id: 'fitness-wellness',
      number: '06',
      title: 'FITNESS & WELLNESS',
      description:
        'Develop healthier habits, improve energy levels, and maintain a balanced lifestyle.',
      focus: 'Mobility · Daily Energy · Longevity',
      image: IMAGES.heroBodybuilder,
      imageAlt: 'Athlete focused on lifting technique in a modern dark strength gym',
    },
  ] as ServiceItem[],

  facilities: [
    {
      id: 'strength-equipment',
      category: 'Strength Equipment',
      title: 'Dedicated Strength Floor',
      description:
        'Structured resistance stations organized for safe, focused progression. Editable facility details ready for confirmed equipment inventory.',
      image: IMAGES.facilityGymFloor,
      imageAlt: 'Wide view of dark strength floor with racks and benches',
    },
    {
      id: 'free-weights',
      category: 'Free Weights · Dumbbells & Barbells',
      title: 'Free Weight & Barbell Zone',
      description:
        'Barbells, dumbbells, and lifting platforms arranged for compound strength work and hypertrophy sessions.',
      image: IMAGES.strengthBarbell,
      imageAlt: 'Barbell with calibrated black and red weight plates on rubber flooring',
    },
    {
      id: 'weight-machines',
      category: 'Weight Machines',
      title: 'Resistance & Cable Stations',
      description:
        'Targeted machine and cable setups designed for controlled isolation, balanced muscle development, and joint-friendly volume.',
      image: IMAGES.bodybuildingCables,
      imageAlt: 'Cable crossover and pin-loaded resistance training machines',
    },
    {
      id: 'cardio-equipment',
      category: 'Cardio Equipment',
      title: 'Cardio & Conditioning Area',
      description:
        'Dedicated endurance zone built for warm-ups, steady-state conditioning, and stamina development.',
      image: IMAGES.cardioDarkStudio,
      imageAlt: 'Modern dark cardio floor with treadmills and rowing machines',
    },
    {
      id: 'training-environment',
      category: 'Workout Area · Training Environment',
      title: 'Focused Training Atmosphere',
      description:
        'Clean, motivating floor layout in Damak designed to help members stay consistent 365 days a year.',
      image: IMAGES.heroBodybuilder,
      imageAlt: 'High-contrast dark training environment with lifting platform',
    },
  ] as FacilityItem[],

  grandOpening: {
    eyebrow: 'GRAND OPENING OFFER · LIMITED TIME',
    offerHeadline: '15 days admission free',
    urgencyCallout: 'Hurry up!',
    lastDateLabel: 'Last date: 15 days',
    closingCallout: 'Don’t miss out!',
    bannerImage: IMAGES.grandOpeningPromo,
    bannerAlt: 'Muscular fitness athlete lifting a heavy Olympic barbell under red and golden-yellow gym lights',
  } as GrandOpeningPromo,

  memberships: [
    {
      id: 'monthly',
      name: 'Monthly',
      durationLabel: '01',
      tierLabel: 'Flexible Start',
      priceDisplay: 'Rs. 2,500',
      effectiveNote: 'Full monthly access · Zero long-term lock-in',
      category: 'standard',
      summary: 'Ideal for getting started right away with full floor, strength, and cardio access.',
      features: [
        '15 days admission free (Grand Opening)',
        'Full gym & free weights access',
        'Strength & cardio equipment',
      ],
    },
    {
      id: '3-months',
      name: '3 Months',
      durationLabel: '02',
      tierLabel: 'Build Consistency',
      priceDisplay: 'Rs. 6,000',
      effectiveNote: 'Rs. 2,000 / month · Save Rs. 1,500',
      category: 'standard',
      summary: 'Build momentum across a full 90-day strength, muscle, or conditioning cycle.',
      features: [
        '15 days admission free (Grand Opening)',
        'Full gym & strength training access',
        'Cardio & workout environment',
      ],
    },
    {
      id: '6-months',
      name: '6 Months',
      durationLabel: '03',
      tierLabel: 'Serious Progress',
      priceDisplay: 'Rs. 9,000',
      effectiveNote: 'Rs. 1,500 / month · Save Rs. 6,000',
      category: 'standard',
      summary: 'Designed for visible physique transformation and steady year-round discipline.',
      features: [
        '15 days admission free (Grand Opening)',
        'All strength, bodybuilding & cardio zones',
        'Training guidance on the floor',
      ],
    },
    {
      id: '1-year',
      name: '1 Year',
      durationLabel: '04',
      tierLabel: 'Best Annual Value',
      priceDisplay: 'Rs. 12,000',
      effectiveNote: 'Rs. 1,000 / month · Save Rs. 18,000',
      category: 'standard',
      featured: true,
      accent: 'yellow',
      summary: 'Commit to a full 365-day transformation at our lowest monthly equivalent rate.',
      features: [
        '15 days admission free (Grand Opening)',
        'Unrestricted 365-day gym floor access',
        'Strength, cardio & fitness guidance',
      ],
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      durationLabel: 'Individual Lifetime',
      tierLabel: 'One-Time Payment',
      priceDisplay: 'Rs. 65,000',
      effectiveNote: 'Pay once · Train for life at 365 Wellness Gym',
      category: 'lifetime',
      accent: 'red',
      summary: 'Permanent individual membership for dedicated lifters making fitness a lifelong standard.',
      features: [
        '15 days admission free (Grand Opening)',
        'Lifetime gym floor, weights & cardio access',
        'Priority support & member community perks',
      ],
    },
    {
      id: 'couple-lifetime',
      name: 'Couple Lifetime',
      durationLabel: '2-Member Lifetime',
      tierLabel: 'Train Together Forever',
      priceDisplay: 'Rs. 90,000',
      effectiveNote: 'For 2 members · Save Rs. 40,000 vs. two individual lifetime plans',
      category: 'lifetime',
      accent: 'yellow',
      summary: 'Built for partners, spouses, or family members committed to staying strong together for life.',
      features: [
        '15 days admission free for both members',
        'Lifetime full-facility access for two',
        'Shared accountability & priority floor guidance',
      ],
    },
  ] as MembershipPlan[],

  transformations: {
    headingLines: ['YOUR ONLY COMPETITION', 'IS YOURSELF.'],
    subtitle:
      'Real progress is earned through daily discipline. Verified member before-and-after stories and training milestones are published here only with direct member permission.',
    comparison: {
      title: 'Interactive Progress Comparison Frame',
      caption:
        'Visual preview layout — ready for verified Damak member transformation photography upon written consent.',
      beforeLabel: 'STARTING FOUNDATION (EDITABLE SLOT)',
      afterLabel: 'CONSISTENT DISCIPLINE (EDITABLE SLOT)',
      beforeImage: IMAGES.aboutAthlete,
      afterImage: IMAGES.bodybuildingCables,
    },
    milestones: [
      {
        id: 'milestone-strength',
        title: 'Strength & Muscle Progression',
        focusArea: 'Bodybuilding & Resistance',
        timelineNote: 'Verified Member Story Slot',
        description:
          'Reserved for authentic member physique progress, strength milestones, and training journey notes shared with permission.',
        beforeLabel: 'Phase 01',
        afterLabel: 'Current',
        beforeImage: IMAGES.strengthBarbell,
        afterImage: IMAGES.bodybuildingCables,
        isEditableSlot: true,
      },
      {
        id: 'milestone-lifestyle',
        title: 'Weight Management & Stamina',
        focusArea: 'Conditioning & Wellness',
        timelineNote: 'Verified Member Story Slot',
        description:
          'Reserved for sustainable weight management achievements and daily energy transformations from our Damak community.',
        beforeLabel: 'Phase 01',
        afterLabel: 'Current',
        beforeImage: IMAGES.cardioDarkStudio,
        afterImage: IMAGES.facilityGymFloor,
        isEditableSlot: true,
      },
    ] as TransformationSlot[],
  },

  trainers: [
    {
      id: 'trainer-1',
      name: 'Head Strength Coach',
      role: 'Editable Trainer Profile',
      specialization: 'Strength Training & Resistance Technique',
      experience: '[Insert Verified Experience & Credentials]',
      philosophy:
        'Consistent execution of fundamentals builds lasting strength and injury-free progress.',
      image: IMAGES.aboutAthlete,
      imageAlt: 'Strength coach preparing for training session in dark gym',
      isEditableSlot: true,
    },
    {
      id: 'trainer-2',
      name: 'Physique & Bodybuilding Coach',
      role: 'Editable Trainer Profile',
      specialization: 'Bodybuilding & Hypertrophy Programming',
      experience: '[Insert Verified Experience & Credentials]',
      philosophy:
        'Structured volume, disciplined recovery, and measurable progression turn daily effort into physique results.',
      image: IMAGES.bodybuildingCables,
      imageAlt: 'Bodybuilding coach demonstrating cable resistance form',
      isEditableSlot: true,
    },
    {
      id: 'trainer-3',
      name: 'Personal Fitness & Conditioning Coach',
      role: 'Editable Trainer Profile',
      specialization: 'Weight Management, Cardio & Beginner Onboarding',
      experience: '[Insert Verified Experience & Credentials]',
      philosophy:
        'Every beginner deserves clear guidance, supportive coaching, and habits they can sustain year-round.',
      image: IMAGES.heroBodybuilder,
      imageAlt: 'Personal fitness coach setting up lifting station',
      isEditableSlot: true,
    },
  ] as TrainerSlot[],

  motivational: {
    headlineLines: ['NO EXCUSES.', 'NO SHORTCUTS.', 'JUST DISCIPLINE.'],
    lines: [
      'Every rep matters.',
      'Every step matters.',
      'Every day is an opportunity to become stronger.',
    ],
    campaignLines: ['365 DAYS.', '365 CHANCES.', 'ONE STRONGER YOU.'],
    backdropImage: IMAGES.strengthBarbell,
  },

  gallery: [
    {
      id: 'gal-1',
      title: 'Main Strength Floor',
      category: 'Interior',
      caption: 'Dark architectural lifting lanes and organized strength racks.',
      image: IMAGES.facilityGymFloor,
      imageAlt: '365 Wellness Gym architectural main training floor preview',
      aspect: 'wide',
    },
    {
      id: 'gal-2',
      title: 'Heavy Barbell Platform',
      category: 'Strength',
      caption: 'Focused compound strength work with Olympic iron.',
      image: IMAGES.strengthBarbell,
      imageAlt: 'Loaded barbell resting on dark rubber lifting platform with chalk dust',
      aspect: 'square',
    },
    {
      id: 'gal-3',
      title: 'Pre-Lift Focus',
      category: 'Athletes',
      caption: 'Discipline begins before the first working set.',
      image: IMAGES.aboutAthlete,
      imageAlt: 'Athlete wrapping wrist straps before training',
      aspect: 'tall',
    },
    {
      id: 'gal-4',
      title: 'Cable & Isolation Work',
      category: 'Athletes',
      caption: 'Controlled tension for physique symmetry and muscle detail.',
      image: IMAGES.bodybuildingCables,
      imageAlt: 'Muscular athlete training on cable crossover machine',
      aspect: 'square',
    },
    {
      id: 'gal-5',
      title: 'Cardio & Endurance Zone',
      category: 'Conditioning',
      caption: 'Dedicated conditioning lane for stamina and cardiovascular training.',
      image: IMAGES.cardioDarkStudio,
      imageAlt: 'Dark cardio training area with curved treadmills and rowing ergometers',
      aspect: 'wide',
    },
    {
      id: 'gal-6',
      title: 'Barbell Setup Stance',
      category: 'Strength',
      caption: 'Intentional setup, braced core, and disciplined execution.',
      image: IMAGES.heroBodybuilder,
      imageAlt: 'Bodybuilder gripping an Olympic barbell under dramatic red rim lighting',
      aspect: 'wide',
    },
  ] as GalleryItem[],

  testimonials: {
    headingLines: ['REAL PEOPLE.', 'REAL DISCIPLINE.', 'REAL PROGRESS.'],
    notice:
      'We publish only verified reviews from real 365 Wellness Gym members in Damak. No fabricated ratings or anonymous stock testimonials.',
    slots: [
      {
        id: 'review-slot-1',
        memberName: 'Verified Member Story',
        journeyFocus: 'Strength & Bodybuilding',
        experienceNote: 'Editable Review Slot — Published With Member Consent',
        quote:
          'Space reserved for an authentic member review highlighting training environment, equipment flow, and personal strength progress at 365 Wellness Gym.',
        isEditableSlot: true,
      },
      {
        id: 'review-slot-2',
        memberName: 'Verified Member Story',
        journeyFocus: 'Beginner Fitness Journey',
        experienceNote: 'Editable Review Slot — Published With Member Consent',
        quote:
          'Space reserved for a Damak member sharing their first-time gym experience, consistency routine, and coaching support.',
        isEditableSlot: true,
      },
      {
        id: 'review-slot-3',
        memberName: 'Verified Member Story',
        journeyFocus: 'Weight Management & Wellness',
        experienceNote: 'Editable Review Slot — Published With Member Consent',
        quote:
          'Space reserved for a genuine member story reflecting sustainable exercise habits, improved stamina, and daily wellness.',
        isEditableSlot: true,
      },
    ] as TestimonialSlot[],
  },

  faqs: [
    {
      id: 'faq-location',
      question: 'Where is 365 Wellness Gym located?',
      answer:
        '365 Wellness Gym is located in Damak, Jhapa, Nepal. Once the exact verified street landmark and Google Maps pin are updated in the site settings, direct turn-by-turn directions are available in our Contact & Location section.',
    },
    {
      id: 'faq-who-can-join',
      question: 'Who can join 365 Wellness Gym?',
      answer:
        'Everyone committed to building a healthier, stronger lifestyle is welcome—from complete beginners taking their first step in fitness to experienced strength athletes and bodybuilders across Damak and Jhapa.',
    },
    {
      id: 'faq-beginners',
      question: 'Is the gym suitable for beginners?',
      answer:
        'Yes. Beginners receive welcoming orientation, clear guidance on safe exercise form, and structured starting routines so you can train with confidence from day one.',
    },
    {
      id: 'faq-workouts',
      question: 'What types of workouts are available?',
      answer:
        'We support Strength Training, Bodybuilding, Weight Management, Cardio Training, Personal Training, and overall Fitness & Wellness programming.',
    },
    {
      id: 'faq-personal-training',
      question: 'Do you offer personal training?',
      answer:
        'Yes. Personal training and structured fitness guidance are available for members who want tailored workout planning, technique coaching, and consistent accountability.',
    },
    {
      id: 'faq-membership',
      question: 'What are the membership plans?',
      answer:
        'Our official membership fee structure is: Monthly Rs. 2,500, 3 Months Rs. 6,000, 6 Months Rs. 9,000, 1 Year Rs. 12,000, Lifetime Rs. 65,000, and Couple Lifetime Rs. 90,000. During our Grand Opening promotion, enjoy 15 days admission free (Last date: 15 days).',
    },
    {
      id: 'faq-how-to-join',
      question: 'How can I join the gym?',
      answer:
        'Click "JOIN NOW" anywhere on the website to submit a membership enquiry, message us via WhatsApp once connected, or visit 365 Wellness Gym in Damak to tour the space and register in person.',
    },
    {
      id: 'faq-first-workout',
      question: 'What should I bring for my first workout?',
      answer:
        'Bring comfortable athletic clothing, clean indoor training shoes, a water bottle, and a personal gym towel. Everything else needed to get started will be explained during your orientation.',
    },
    {
      id: 'faq-contact',
      question: 'How can I contact the gym?',
      answer:
        'You can call us directly at 9718090890, send an enquiry through the Contact section on this website, message us on WhatsApp, or connect via our social media channels.',
    },
  ] as FaqItem[],
};
