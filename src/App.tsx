/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {HeroSection, NavModalType} from './components/HeroSection';
import {ServicesCarousel} from './components/ServicesCarousel';
import {ImplantTechSection} from './components/ImplantTechSection';
import {IndicationsSection} from './components/IndicationsSection';
import {BookingModal, DetailModal} from './components/ClinicModals';
import {ImplantMethod, ServiceItem} from './data/clinicData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<ImplantMethod | null>(null);
  const [activeNavModal, setActiveNavModal] = useState<NavModalType>(null);

  // Sync canonical link and og:url dynamically in SPA context
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const handleOpenBooking = (presetTopic?: string) => {
    setBookingTopic(presetTopic);
    setBookingOpen(true);
  };

  const handleCloseDetails = () => {
    setSelectedService(null);
    setSelectedMethod(null);
    setActiveNavModal(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#F4F5F4] text-[#1D201E]">
        <main className="w-full p-0 m-0">
          <HeroSection
            onOpenBooking={handleOpenBooking}
            onOpenModal={(modal) => setActiveNavModal(modal)}
            onSelectService={(service) => setSelectedService(service)}
          />

          <ServicesCarousel onSelectService={(service) => setSelectedService(service)} />

          <ImplantTechSection onSelectMethod={(method) => setSelectedMethod(method)} />

          <IndicationsSection onOpenBooking={handleOpenBooking} />

          {/* Quiet minimal footer */}
          <footer className="w-full bg-[#EAECEB] border-t border-black/5 px-6 md:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-[#7D827F]">
            <div>© 2026 Dr. Maxim Bocharov · Oral &amp; Maxillofacial Surgeon</div>
            <nav aria-label="Footer navigation" className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveNavModal('about')}
                className="hover:text-[#1D201E] transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => setActiveNavModal('cases')}
                className="hover:text-[#1D201E] transition-colors cursor-pointer"
              >
                Cases
              </button>
              <button
                type="button"
                onClick={() => setActiveNavModal('contacts')}
                className="hover:text-[#1D201E] transition-colors cursor-pointer"
              >
                Contacts
              </button>
            </nav>
          </footer>
        </main>

        <BookingModal
          isOpen={bookingOpen}
          presetTopic={bookingTopic}
          onClose={() => setBookingOpen(false)}
        />

        <DetailModal
          service={selectedService}
          method={selectedMethod}
          navModal={activeNavModal}
          onClose={handleCloseDetails}
          onBook={(topic) => handleOpenBooking(topic)}
        />
      </div>
    </MotionConfig>
  );
}
