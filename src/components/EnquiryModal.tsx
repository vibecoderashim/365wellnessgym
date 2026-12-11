import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';
import {
  buildWhatsAppEnquiryUrl,
  validateEnquiryForm,
  type EnquiryFormInput,
} from '../utils/gymLogic';

interface EnquiryModalProps {
  open: boolean;
  initialService: string;
  onClose: () => void;
  onSubmitSuccess: (entry: EnquiryFormInput & { submittedAt: string }) => void;
}

export function EnquiryModal({
  open,
  initialService,
  onClose,
  onSubmitSuccess,
}: EnquiryModalProps) {
  const [form, setForm] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    service: initialService || 'Standard Membership',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setForm({
        name: '',
        phone: '',
        service: initialService || 'Standard Membership',
        message: '',
      });
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialService]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const whatsapp = buildWhatsAppEnquiryUrl(
    SITE_CONTENT.business.whatsappNumber,
    `Hi 365 Wellness Gym Damak, my name is ${form.name || 'a new visitor'} and I want details about ${form.service}.`,
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEnquiryForm(form);
    setErrors(result.errors);
    if (!result.valid) return;

    onSubmitSuccess({
      ...form,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/88 p-4"
    >
      <div className="relative w-full max-w-lg border border-white/15 bg-[#111111] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E50914]">
              365 WELLNESS GYM · DAMAK
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 font-display text-3xl font-bold uppercase tracking-[0.04em] text-white"
            >
              START YOUR TRANSFORMATION
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close membership enquiry dialog"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 space-y-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-[#E50914] mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.06em] text-white">
                  Enquiry Confirmed
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Thank you, <span className="font-semibold text-white">{form.name}</span>. Your
                  enquiry for <span className="font-semibold text-white">{form.service}</span> has
                  been recorded with phone{' '}
                  <span className="font-mono text-white">{form.phone}</span>.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {whatsapp.configured && (
                <a
                  href={whatsapp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#E50914] hover:bg-[#990000] text-white font-display text-xs font-semibold uppercase tracking-[0.16em] py-3.5 px-4 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>CONTINUE ON WHATSAPP</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center border border-white/25 hover:border-white text-white font-display text-xs font-semibold uppercase tracking-[0.16em] py-3.5 px-4 transition-colors cursor-pointer"
              >
                RETURN TO WEBSITE
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-1.5"
              >
                Your Name *
              </label>
              <input
                id="modal-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your name"
                className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-[#ff6b72]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-1.5"
              >
                Your Phone / WhatsApp *
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, phone: e.target.value }));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+977 98XXXXXXXX"
                className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none"
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-[#ff6b72]">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-service"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-1.5"
              >
                Selected Plan / Program *
              </label>
              <input
                id="modal-service"
                type="text"
                value={form.service}
                onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
              />
              {errors.service && (
                <p role="alert" className="mt-1 text-xs text-[#ff6b72]">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-message"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/85 mb-1.5"
              >
                Optional Note
              </label>
              <textarea
                id="modal-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Preferred training time or fitness goal..."
                className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#E50914] hover:bg-[#990000] text-white font-display text-sm font-semibold uppercase tracking-[0.18em] py-4 transition-colors cursor-pointer"
            >
              SUBMIT MEMBERSHIP ENQUIRY
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/88 p-4"
    >
      <div className="w-full max-w-xl border border-white/15 bg-[#111111] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2
            id="legal-modal-title"
            className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-white"
          >
            {doc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:border-[#E50914] hover:bg-[#E50914] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/75 max-h-[60vh] overflow-y-auto pr-1">
          {doc === 'privacy' ? (
            <>
              <p>
                365 Wellness Gym (Damak, Jhapa, Nepal) collects enquiry details—such as your name,
                phone number, and fitness goals—solely to respond to membership requests, gym visit
                inquiries, and personal training consultations.
              </p>
              <p>
                We never sell or share member contact details with third parties. Member
                transformation photographs and testimonials are published only after direct written
                member permission.
              </p>
            </>
          ) : (
            <>
              <p>
                All membership rates, operating hours, and facility guidelines at 365 Wellness Gym
                (Damak, Jhapa, Nepal) are confirmed in person at registration.
              </p>
              <p>
                Members agree to follow safe lifting practices, respect shared training equipment,
                and consult a qualified healthcare professional before starting an intense new
                exercise program if they have medical conditions.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
