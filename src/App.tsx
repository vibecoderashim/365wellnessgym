import { useEffect, useMemo, useState } from 'react';
import { SITE_CONTENT } from './config/siteContent';
import { generateStructuredData, type EnquiryFormInput } from './utils/gymLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { Equipment3DShowcase } from './components/Equipment3DShowcase';
import { ServicesSection } from './components/ServicesSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { MembershipSection } from './components/MembershipSection';
import { TransformationSection } from './components/TransformationSection';
import { TrainersSection } from './components/TrainersSection';
import { MotivationalSection } from './components/MotivationalSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal, LegalModal } from './components/EnquiryModal';
import { MobileStickyBar } from './components/MobileStickyBar';

type SubmittedEnquiry = EnquiryFormInput & { submittedAt: string };

export default function App() {
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Grand Opening — 15 Days Admission Free');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [enquiries, setEnquiries] = useState<SubmittedEnquiry[]>([]);

  const structuredData = useMemo(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://365wellnessgym.com';
    return generateStructuredData(SITE_CONTENT.business, SITE_CONTENT.faqs, origin);
  }, []);

  // Dynamically synchronize canonical URL & og:url in SPA context
  useEffect(() => {
    const canonicalHref = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalHref;
  }, []);

  const handleOpenJoin = (service?: string) => {
    if (service) {
      setSelectedService(service);
    }
    setJoinModalOpen(true);
  };

  const handleEnquirySubmitted = (entry: SubmittedEnquiry) => {
    setEnquiries((prev) => [entry, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Schema.org Structured Data (SportsActivityLocation / LocalBusiness, Organization, BreadcrumbList, FAQPage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Navbar onOpenJoin={handleOpenJoin} />

      <main>
        <HeroSection onOpenJoin={handleOpenJoin} />
        <MembershipSection onSelectPlan={handleOpenJoin} />
        <AboutSection />
        <Equipment3DShowcase />
        <ServicesSection onSelectService={handleOpenJoin} />
        <FacilitiesSection />
        <TransformationSection
          onStartJourney={() => handleOpenJoin('Start Your Fitness Journey')}
        />
        <TrainersSection onBookTrainer={handleOpenJoin} />
        <MotivationalSection />
        <GallerySection />
        <TestimonialsSection
          onShareStory={() => handleOpenJoin('Member Story Submission')}
        />
        <FaqSection />
        <ContactSection
          preselectedService={selectedService}
          onEnquirySubmitted={handleEnquirySubmitted}
          recentEnquiriesCount={enquiries.length}
        />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <MobileStickyBar onJoinClick={() => handleOpenJoin('General Membership Enquiry')} />

      <EnquiryModal
        open={joinModalOpen}
        initialService={selectedService}
        onClose={() => setJoinModalOpen(false)}
        onSubmitSuccess={handleEnquirySubmitted}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
