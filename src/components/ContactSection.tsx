import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import {
  buildWhatsAppEnquiryUrl,
  validateEnquiryForm,
  type EnquiryFormInput,
} from '../utils/gymLogic';
import { SocialLinks } from './SocialLinks';

interface ContactSectionProps {
  preselectedService: string;
  onEnquirySubmitted: (entry: EnquiryFormInput & { submittedAt: string }) => void;
  recentEnquiriesCount: number;
}

const SERVICE_OPTIONS = [
  'Grand Opening — 15 Days Admission Free',
  'Monthly — Rs. 2,500',
  '3 Months — Rs. 6,000',
  '6 Months — Rs. 9,000',
  '1 Year — Rs. 12,000',
  'Lifetime — Rs. 65,000',
  'Couple Lifetime — Rs. 90,000',
  'Strength Training',
  'Bodybuilding',
  'Weight Management',
  'Cardio Training',
  'Personal Training',
  'Fitness & Wellness',
  'General Gym Visit',
];

export function ContactSection({
  preselectedService,
  onEnquirySubmitted,
  recentEnquiriesCount,
}: ContactSectionProps) {
  const [form, setForm] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    service: preselectedService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormInput, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<EnquiryFormInput | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const whatsappInfo = buildWhatsAppEnquiryUrl(
    SITE_CONTENT.business.whatsappNumber,
    `Hello 365 Wellness Gym Damak, I am interested in ${form.service || 'membership details'}.`,
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateEnquiryForm(form);
    setErrors(validation.errors);
    if (!validation.valid) {
      setSubmittedSummary(null);
      return;
    }

    const record = {
      ...form,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    onEnquirySubmitted(record);
    setSubmittedSummary(form);
    setForm({
      name: '',
      phone: '',
      service: preselectedService || SERVICE_OPTIONS[0],
      message: '',
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#080808] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#E50914] mb-3">
            <span aria-hidden="true" className="h-[2px] w-10 bg-[#E50914]" />
            <span>CONTACT &amp; LOCATION</span>
          </div>
          <h2
            id="contact-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-[0.02em] text-white"
          >
            YOUR FITNESS JOURNEY
            <span className="block text-[#E50914]">STARTS HERE.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Business Information & Damak Location Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/10 bg-[#111111] p-7 space-y-6">
              <div>
                <p className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-white">
                  365 WELLNESS GYM
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#858585]">
                  {SITE_CONTENT.business.slogan}
                </p>
              </div>

              <dl className="space-y-5 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 shrink-0 text-[#E50914] mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858585]">
                      Location
                    </dt>
                    <dd className="mt-1 text-white font-medium">
                      {SITE_CONTENT.business.locationLabel}
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#858585]">
                      [INSERT VERIFIED GOOGLE MAPS LOCATION]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 shrink-0 text-[#E50914] mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858585]">
                      Official Phone
                    </dt>
                    <dd className="mt-1 text-white font-medium">
                      <a
                        href={`tel:${SITE_CONTENT.business.phoneDisplay.replace(/[^+\d]/g, '')}`}
                        className="hover:text-[#E50914] transition-colors"
                      >
                        {SITE_CONTENT.business.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-[#E50914] mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858585]">
                      Opening Hours
                    </dt>
                    <dd className="mt-1 text-white font-medium">
                      {SITE_CONTENT.business.openingHours}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* WhatsApp & Google Maps CTAs */}
              <div className="flex flex-col gap-3 border-t border-white/10 pt-6">
                {whatsappInfo.configured ? (
                  <a
                    href={whatsappInfo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#E50914] hover:bg-[#990000] text-white font-display text-sm font-semibold uppercase tracking-[0.16em] py-3.5 px-5 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>JOIN 365 WELLNESS GYM (WHATSAPP)</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((prev) => !prev)}
                      className="inline-flex w-full items-center justify-center gap-2.5 bg-[#E50914] hover:bg-[#990000] text-white font-display text-sm font-semibold uppercase tracking-[0.16em] py-3.5 px-5 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>JOIN 365 WELLNESS GYM (WHATSAPP)</span>
                    </button>
                    {whatsappNotice && (
                      <p
                        role="status"
                        className="mt-2.5 border border-white/15 bg-[#080808] p-3 text-xs leading-relaxed text-white/80"
                      >
                        WhatsApp direct link activates automatically as soon as the official
                        WhatsApp number is added in site content settings. Meanwhile, submit the
                        enquiry form right next to this panel.
                      </p>
                    )}
                  </div>
                )}

                <a
                  href={SITE_CONTENT.business.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white text-white font-display text-xs font-semibold uppercase tracking-[0.18em] py-3.5 px-5 transition-colors"
                >
                  <span>VISIT OUR GYM — DIRECTIONS IN DAMAK</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E50914]" aria-hidden="true" />
                </a>
              </div>

              <SocialLinks variant="contact" />
            </div>

            {/* Interactive Damak Location Visual Panel */}
            <div className="border border-white/10 bg-[#111111] p-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
                  DAMAK, JHAPA · NEPAL
                </p>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#858585]">
                  Google Maps Ready
                </span>
              </div>
              <div className="relative overflow-hidden border border-white/10 bg-[#080808] p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
                <div className="relative z-10 flex flex-col items-start gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E50914]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>365 Wellness Gym Pin</span>
                  </span>
                  <p className="text-sm text-white/80">
                    Serving Damak and surrounding Jhapa communities. Update the verified Google
                    Maps pin URL in configuration for exact turn-by-turn street navigation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Membership & Contact Enquiry Form */}
          <div className="lg:col-span-7 border border-white/10 bg-[#111111] p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-6 mb-7">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-white">
                  SEND AN ENQUIRY
                </h3>
                <p className="mt-1 text-sm text-[#858585]">
                  Request membership details, personal training availability, or a gym visit.
                </p>
              </div>
              {recentEnquiriesCount > 0 && (
                <span className="text-xs font-mono tabular-nums uppercase tracking-[0.14em] text-[#E50914]">
                  {recentEnquiriesCount} Sent This Session
                </span>
              )}
            </div>

            {submittedSummary && (
              <div
                role="status"
                aria-live="polite"
                className="mb-7 flex items-start gap-3.5 border border-[#E50914]/60 bg-[#1A1011] p-5"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E50914] mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-display text-base font-semibold uppercase tracking-[0.08em] text-white">
                    Enquiry Received — Thank You, {submittedSummary.name}
                  </p>
                  <p className="mt-1 text-white/80">
                    We have recorded your interest in{' '}
                    <span className="text-white font-semibold">{submittedSummary.service}</span>{' '}
                    using contact number{' '}
                    <span className="font-mono text-white">{submittedSummary.phone}</span>. Our
                    Damak front desk will follow up with membership details.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#ff6b72]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-2"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+977 98XXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none transition-colors"
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs text-[#ff6b72]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-2"
                >
                  Interested Service or Plan *
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, service: e.target.value }));
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white focus:border-[#E50914] focus:outline-none transition-colors"
                >
                  {!SERVICE_OPTIONS.includes(form.service) && form.service && (
                    <option value={form.service}>{form.service}</option>
                  )}
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1.5 text-xs text-[#ff6b72]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-2"
                >
                  Fitness Goals / Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell us your goals, preferred workout time, or questions about joining..."
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#ff6b72]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#E50914] hover:bg-[#990000] active:scale-[0.98] text-white font-display text-sm sm:text-base font-semibold uppercase tracking-[0.18em] px-8 py-4 transition-colors cursor-pointer"
              >
                GET MEMBERSHIP DETAILS
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
