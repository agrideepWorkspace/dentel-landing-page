import React, {useId, useRef, useState} from 'react';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import {ChevronDown, Menu, Phone, Plus, X} from 'lucide-react';
import {DOCTOR_PORTRAIT_URL, SERVICES, ServiceItem} from '../data/clinicData';

export type NavModalType = 'about' | 'cases' | 'reviews' | 'blog' | 'contacts' | null;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroSectionProps {
  onOpenBooking: (presetTopic?: string) => void;
  onOpenModal: (modal: NavModalType) => void;
  onSelectService: (service: ServiceItem) => void;
}

const StraumannLeafIcon: React.FC<{className?: string}> = ({className = 'h-4 w-4'}) => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B4F03C" />
          <stop offset="100%" stopColor="#5E9C12" />
        </linearGradient>
      </defs>
      <path
        d="M14.2 4.5C18.8 5.2 22.5 8.8 22.5 13.7C22.5 18.8 18.4 22.8 13.4 23.4C14.7 20.1 14.3 16.9 11.7 14.3C9.2 11.8 6.4 12.1 5.6 12.3C6.8 7.5 10.2 3.9 14.2 4.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M7.4 16.2C9.6 15.8 11.8 16.8 12.8 18.9C13.6 20.6 13.2 22.2 12.5 23.3C9.2 22.7 6.8 19.7 7.4 16.2Z"
        fill="#8AD024"
        fillOpacity="0.9"
      />
    </svg>
  );
};

const ToothPearlIcon: React.FC<{className?: string}> = ({className = 'h-4 w-4'}) => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="4" x2="20" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E6E5" />
          <stop offset="100%" stopColor="#9FA7A5" />
        </linearGradient>
      </defs>
      <path
        d="M9.6 5.2C11.4 5.2 12.6 6.1 14 6.1C15.4 6.1 16.6 5.2 18.4 5.2C20.9 5.2 22.4 7.5 22.1 10.6C21.8 13.2 20.4 15.1 19.7 17.5C19.1 19.7 18.6 22.8 17.1 22.8C15.8 22.8 15.3 18.5 14 18.5C12.7 18.5 12.2 22.8 10.9 22.8C9.4 22.8 8.9 19.7 8.3 17.5C7.6 15.1 6.2 13.2 5.9 10.6C5.6 7.5 7.1 5.2 9.6 5.2Z"
        fill={`url(#${gradId})`}
        stroke="#5C6470"
        strokeWidth="1.1"
      />
      <path
        d="M10.2 8.2C11.2 8.9 12.5 9.2 14 9.2C15.5 9.2 16.8 8.9 17.8 8.2"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenModal,
  onSelectService,
}) => {
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);
  const badgeOneY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const badgeTwoY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setServicesMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full flex flex-col justify-between overflow-hidden min-h-[640px] lg:h-[100svh] lg:min-h-[680px] lg:max-h-[900px] rounded-b-[28px] md:rounded-b-[38px] bg-[linear-gradient(118deg,#E4E7E6_0%,#ECEEED_48%,#F3F5F4_100%)] border-b border-black/[0.04]"
    >
      {/* Subtle studio lighting radial highlights matching light editorial studio */}
      <motion.div
        style={{scale: glowScale}}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] h-[580px] w-[580px] rounded-full bg-white/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[4%] h-[360px] w-[360px] rounded-full bg-[#D5DBD8]/50 blur-3xl"
      />

      {/* Desktop Top Navigation — Single Row, Balanced 3-Column Header */}
      <motion.header
        initial={{opacity: 0, y: -12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
        className="relative z-30 hidden lg:grid grid-cols-12 items-center gap-6 px-10 xl:px-16 pt-5 pb-2 shrink-0"
      >
        <div className="col-span-3 flex items-center">
          <a
            href="#hero"
            className="text-[17px] font-semibold tracking-tight text-[#181B1F] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            Dr. Bocharov
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="col-span-6 flex items-center justify-center gap-7 text-[13.5px] font-medium text-[#3F4652]"
        >
          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {servicesMenuOpen && (
                <motion.div
                  initial={{opacity: 0, y: -8, scale: 0.96}}
                  animate={{opacity: 1, y: 0, scale: 1}}
                  exit={{opacity: 0, y: -6, scale: 0.96}}
                  transition={{duration: 0.2, ease: EASE_OUT_EXPO}}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                  className="absolute left-0 top-full mt-3 w-72 rounded-2xl bg-white/95 backdrop-blur-md p-2 shadow-xl border border-black/8 z-50 origin-top-left"
                >
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setServicesMenuOpen(false);
                        onSelectService(service);
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F3F5F4] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="text-[13px] font-medium text-[#181B1F]">{service.title}</span>
                      <span className="text-[11px] font-medium text-[#4F6F16]">Details</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('cases')}
            className="hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            Cases
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('about')}
            className="hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('reviews')}
            className="hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            Reviews
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('blog')}
            className="hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            Journal
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('contacts')}
            className="hover:text-[#181B1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#181B1F] rounded"
          >
            Contacts
          </button>
        </nav>

        <div className="col-span-3 flex items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-[#181B1F]/10 px-5 py-2.5 text-[13px] font-medium text-[#181B1F] shadow-[0_2px_10px_rgba(24,27,31,0.05)] hover:bg-[#F7F9F8] hover:border-[#181B1F]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Visit</span>
            <Plus className="h-3.5 w-3.5 text-[#181B1F]" />
          </button>
          <motion.button
            type="button"
            whileHover={{scale: 1.07}}
            whileTap={{scale: 0.94}}
            onClick={() => onOpenModal('contacts')}
            aria-label="Call or contact clinic"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B4F03C] text-[#181B1F] shadow-sm hover:bg-[#A8E636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 cursor-pointer shrink-0"
          >
            <Phone className="h-4 w-4 fill-current" />
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile / Tablet Top Pill Bar */}
      <header className="relative z-30 flex lg:hidden items-center justify-between mx-4 mt-4 rounded-full bg-white/95 backdrop-blur-md border border-[#181B1F]/8 px-4 py-2.5 shadow-sm">
        <a
          href="#hero"
          className="text-[15px] font-semibold tracking-tight text-[#181B1F] whitespace-nowrap shrink-0"
        >
          Dr. Bocharov
        </a>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F4F3] hover:bg-[#E7EAE8] px-3 py-1.5 text-[12px] font-medium text-[#181B1F] cursor-pointer"
          >
            <span>Book Visit</span>
            <Plus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('contacts')}
            aria-label="Clinic contacts"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B4F03C] text-[#181B1F] cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F2F1] text-[#181B1F] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{opacity: 0, y: -10, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -8, scale: 0.97}}
            transition={{duration: 0.22, ease: EASE_OUT_EXPO}}
            className="relative z-40 mx-4 mt-2 rounded-2xl bg-white/98 backdrop-blur-md border border-black/8 p-4 shadow-xl lg:hidden origin-top"
          >
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#181B1F]">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('cases');
                }}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                Cases
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('about');
                }}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('reviews');
                }}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('blog');
                }}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                Journal
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('contacts');
                }}
                className="rounded-xl bg-[#F3F4F3] px-3.5 py-2.5 text-left"
              >
                Contacts
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Main Grid */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch px-5 pt-6 pb-0 lg:px-10 xl:px-16 lg:pt-4 min-h-0">
        {/* Left Typography, CTA & Stats Column */}
        <div className="lg:col-span-6 relative z-20 flex flex-col justify-between pb-6 lg:pb-10 min-h-0">
          <div className="my-auto py-1">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO}}
              className="inline-flex items-center rounded-full bg-white/80 backdrop-blur-sm border border-[#181B1F]/12 px-3.5 py-1.5 text-[11.5px] md:text-xs font-medium text-[#181B1F] shadow-[0_1px_4px_rgba(24,27,31,0.05)] mb-4 lg:mb-5"
            >
              Oral &amp; Maxillofacial Surgeon
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO}}
              className="text-[36px] sm:text-[46px] lg:text-[clamp(2.75rem,4.1vw,3.95rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#181B1F] max-w-[600px] [text-wrap:balance]"
            >
              <span className="text-[#181B1F]">Dr. Maxim Bocharov</span>
              <span className="block mt-2 text-[0.5em] sm:text-[0.46em] font-medium tracking-[-0.015em] leading-[1.2] text-[#3F4652]">
                MD, DDS · Implantologist
              </span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO}}
              className="mt-3.5 lg:mt-4 max-w-[410px] text-[14.5px] md:text-[16px] leading-[1.5] text-[#3F4652] font-normal"
            >
              Surgical dentistry where clinical precision begins before the operation
            </motion.p>

            {/* Primary CTA (Desktop + Mobile) */}
            <motion.div
              initial={{opacity: 0, y: 14, scale: 0.96}}
              animate={{opacity: 1, y: 0, scale: 1}}
              transition={{duration: 0.5, delay: 0.27, ease: EASE_OUT_EXPO}}
              className="mt-6 lg:mt-7"
            >
              <motion.button
                type="button"
                whileHover={{scale: 1.03}}
                whileTap={{scale: 0.97}}
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#B4F03C] hover:bg-[#A8E636] px-7 py-3.5 text-[14px] font-semibold text-[#181B1F] shadow-[0_8px_24px_rgba(168,230,54,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Book a Consultation</span>
                <Plus className="h-4 w-4 text-[#181B1F]" />
              </motion.button>
            </motion.div>
          </div>

          {/* Stats Section — High-Contrast Charcoal & Slate */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO}}
            className="mt-7 lg:mt-3 pt-2 flex flex-row items-center gap-6 sm:gap-9 shrink-0"
          >
            <div>
              <div className="text-[32px] lg:text-[38px] font-semibold leading-none tracking-tight text-[#181B1F] tabular-nums">
                20<span className="text-[#5C9E12]">+</span>
              </div>
              <div className="mt-1.5 text-[12.5px] text-[#3F4652] font-medium">years experience</div>
            </div>

            <div className="h-9 w-px bg-[#181B1F]/15" aria-hidden="true" />

            <div>
              <div className="text-[32px] lg:text-[38px] font-semibold leading-none tracking-tight text-[#181B1F] tabular-nums">
                300<span className="text-[#5C9E12]">+</span>
              </div>
              <div className="mt-1.5 text-[12.5px] text-[#3F4652] font-medium">
                surgeries per year
              </div>
            </div>
          </motion.div>

          {/* Mobile / Tablet Non-Overlapping Credential Badges Row */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => onOpenModal('about')}
              className="flex items-center gap-3 rounded-full bg-white/80 backdrop-blur-md border border-[#181B1F]/10 p-1.5 pr-4 shadow-sm hover:bg-white transition-colors text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F5F4] border border-[#181B1F]/8">
                <StraumannLeafIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-[12px] leading-[1.3] font-medium text-[#181B1F]">
                Official Partner{' '}
                <span className="text-[#3F4652] font-normal block sm:inline">
                  Straumann® Implants
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('technologies')}
              className="flex items-center gap-3 rounded-full bg-white/80 backdrop-blur-md border border-[#181B1F]/10 p-1.5 pr-4 shadow-sm hover:bg-white transition-colors text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F5F4] border border-[#181B1F]/8">
                <ToothPearlIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-[12px] leading-[1.3] font-medium text-[#181B1F]">
                Ambassador{' '}
                <span className="text-[#3F4652] font-normal block sm:inline">
                  All-on-4 &amp; All-on-6
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Dedicated Relative Portrait Stage with Anchored Desktop Badges */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end min-h-0 mt-4 lg:mt-0">
          {/* Dedicated relative wrapper pinning portrait and both floating badges cleanly */}
          <div className="relative w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[530px] xl:max-w-[630px] lg:h-full flex items-end justify-center lg:pt-4">
            {/* Soft ambient studio rim highlight behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-[8%] -translate-x-1/2 h-[82%] w-[78%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0)_72%)] blur-2xl"
            />

            {/* Doctor Portrait — Clean Top Headroom & Smooth Studio Bottom Blend */}
            <motion.div
              initial={{opacity: 0, y: 24, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              transition={{duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO}}
              style={{y: portraitY, scale: portraitScale}}
              className="relative w-[86%] sm:w-[84%] lg:w-auto lg:h-[92%] lg:max-h-[700px] aspect-[3/4] pointer-events-none select-none overflow-hidden"
            >
              <img
                src={DOCTOR_PORTRAIT_URL}
                alt="Dr. Maxim Bocharov — Oral and Maxillofacial Surgeon and Dental Implantologist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top drop-shadow-[0_10px_28px_rgba(24,27,31,0.08)] [mask-image:linear-gradient(to_bottom,black_91%,transparent_100%)]"
              />
            </motion.div>

            {/* Desktop Anchored Badge 1 — Official Partner Straumann Implants (Right of Upper Coat, Clear of Arm) */}
            <motion.button
              type="button"
              initial={{opacity: 0, x: 16, scale: 0.94}}
              animate={{opacity: 1, x: 0, scale: 1}}
              transition={{duration: 0.55, delay: 0.36, ease: EASE_OUT_EXPO}}
              style={{y: badgeOneY}}
              whileHover={{scale: 1.04}}
              whileTap={{scale: 0.97}}
              onClick={() => onOpenModal('about')}
              className="hidden lg:flex absolute right-0 xl:right-[-4px] top-[37%] z-20 items-center gap-2.5 rounded-full bg-white/86 backdrop-blur-2xl backdrop-saturate-150 border border-white/95 p-1.5 pr-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_30px_rgba(24,27,31,0.10)] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F6F2] border border-[#181B1F]/8 shadow-xs">
                <StraumannLeafIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-[11.5px] leading-[1.28] font-semibold text-[#181B1F] whitespace-nowrap">
                Official Partner
                <span className="block font-medium text-[#3F4652]">Straumann® Implants</span>
              </span>
            </motion.button>

            {/* Desktop Anchored Badge 2 — Ambassador All-on-4 & All-on-6 (Lower-Left Edge of Portrait) */}
            <motion.button
              type="button"
              initial={{opacity: 0, x: -16, scale: 0.94}}
              animate={{opacity: 1, x: 0, scale: 1}}
              transition={{duration: 0.55, delay: 0.44, ease: EASE_OUT_EXPO}}
              style={{y: badgeTwoY}}
              whileHover={{scale: 1.04}}
              whileTap={{scale: 0.97}}
              onClick={() => scrollToSection('technologies')}
              className="hidden lg:flex absolute left-0 xl:left-[-16px] bottom-[15%] z-20 items-center gap-2.5 rounded-full bg-white/86 backdrop-blur-2xl backdrop-saturate-150 border border-white/95 p-1.5 pr-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_12px_30px_rgba(24,27,31,0.10)] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 text-left cursor-pointer"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F6F2] border border-[#181B1F]/8 shadow-xs">
                <ToothPearlIcon className="h-4.5 w-4.5" />
              </span>
              <span className="text-[11.5px] leading-[1.28] font-semibold text-[#181B1F] whitespace-nowrap">
                Ambassador
                <span className="block font-medium text-[#3F4652]">All-on-4 &amp; All-on-6</span>
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
