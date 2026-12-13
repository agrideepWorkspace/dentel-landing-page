import React, {useId, useRef, useState} from 'react';
import {AnimatePresence, motion, useScroll, useTransform} from 'motion/react';
import {ArrowRight, ChevronDown, Menu, Phone, Plus, X} from 'lucide-react';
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

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.015]);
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
      className="relative w-full flex flex-col justify-between overflow-hidden min-h-[660px] h-[100svh] max-h-[860px] lg:h-[100svh] lg:min-h-[700px] lg:max-h-[900px] rounded-b-[28px] md:rounded-b-[38px] bg-[#C8C9C8] bg-[linear-gradient(112deg,#AEAFAD_0%,#BCBEBD_24%,#CBCCCB_46%,#DCDDDD_68%,#EAEBEB_86%,#F2F3F2_100%)] border-b border-white/50 shadow-[0_20px_48px_-24px_rgba(24,27,31,0.14)]"
    >
      {/* Silky neutral studio cyclorama lighting layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_88%_at_12%_55%,rgba(160,162,161,0.34)_0%,rgba(176,178,177,0.12)_50%,rgba(190,192,191,0)_78%)]"
      />
      <motion.div
        style={{scale: glowScale}}
        aria-hidden="true"
        className="pointer-events-none absolute top-[26%] right-[-14%] sm:top-[18%] sm:right-[-6%] lg:top-[-6%] lg:right-[4%] h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] lg:h-[680px] lg:w-[680px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.94)_0%,rgba(244,245,244,0.56)_45%,rgba(235,236,235,0)_74%)] blur-2xl"
      />
      {/* Ultra-fine optical film grain to prevent 8-bit gradient banding */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.026] mix-blend-overlay"
      >
        <filter id="hero-studio-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-studio-grain)" />
      </svg>

      {/* Desktop Top Navigation — Left-Aligned Nav Keeping Head Zone Uncrowded */}
      <motion.header
        initial={{opacity: 0, y: -12}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.45, ease: EASE_OUT_EXPO}}
        className="relative z-30 hidden lg:flex items-center justify-between px-10 xl:px-16 pt-6 pb-2 shrink-0"
      >
        <div className="flex items-center gap-10 xl:gap-14">
          <a
            href="#hero"
            className="text-[15.5px] font-medium tracking-[-0.01em] text-white drop-shadow-[0_1px_3px_rgba(24,27,31,0.12)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
          >
            Dr. Bocharov
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 xl:gap-7 text-[13px] font-normal text-white/85 drop-shadow-[0_1px_3px_rgba(24,27,31,0.10)]"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => setServicesMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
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
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              Cases
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('about')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('reviews')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              Reviews
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('blog')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              Journal
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('contacts')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
            >
              Contacts
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileHover={{scale: 1.025, y: -1}}
            whileTap={{scale: 0.97}}
            transition={{duration: 0.22, ease: EASE_OUT_EXPO}}
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.46)_0%,rgba(224,227,226,0.24)_55%,rgba(145,150,149,0.16)_100%)] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.58)_0%,rgba(232,235,234,0.34)_55%,rgba(155,160,159,0.20)_100%)] backdrop-blur-xl backdrop-saturate-150 border border-white/75 ring-1 ring-black/[0.06] px-5 py-2.5 text-[13px] font-medium text-[#1D201E] shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-1.5px_3px_rgba(255,255,255,0.42),0_8px_24px_rgba(18,24,28,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-all duration-300 ease-out whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Visit</span>
            <Plus className="h-3.5 w-3.5 text-[#1D201E]" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{scale: 1.07}}
            whileTap={{scale: 0.94}}
            onClick={() => onOpenModal('contacts')}
            aria-label="Call or contact clinic"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CAFA52] text-[#1D201E] hover:bg-[#D5FF68] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 cursor-pointer shrink-0"
          >
            <Phone className="h-4 w-4 fill-current" />
          </motion.button>
        </div>
      </motion.header>

      {/* Mobile / Tablet Top Pill Bar */}
      <header className="relative z-30 flex lg:hidden items-center justify-between mx-4 mt-3.5 rounded-full bg-white/95 backdrop-blur-md border border-white/85 px-4 py-2 shadow-[0_8px_24px_rgba(24,27,31,0.10)] shrink-0">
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
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F2F4F3] hover:bg-[#E7EAE8] px-3 py-1.5 text-[12px] font-medium text-[#181B1F] cursor-pointer"
          >
            <span>Book Visit</span>
            <Plus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('contacts')}
            aria-label="Clinic contacts"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#CAFA52] text-[#181B1F] cursor-pointer"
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

      {/* Hero Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-5 sm:px-8 pt-5 pb-0 lg:px-10 xl:px-16 lg:pt-4 min-h-0">
        {/* Left Typography, Desktop CTA & Stats Column */}
        <div className="relative z-20 flex-1 flex flex-col justify-start lg:justify-between pb-0 lg:pb-10 lg:max-w-[54%] min-h-0">
          <div className="lg:my-auto py-1">
            <motion.div
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.04, ease: EASE_OUT_EXPO}}
              className="text-[12px] sm:text-[13px] font-medium tracking-[0.015em] text-white/85 drop-shadow-[0_1px_4px_rgba(24,27,31,0.12)] mb-2.5 lg:mb-3.5"
            >
              Oral &amp; Maxillofacial Surgeon
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO}}
              className="text-[38px] sm:text-[48px] lg:text-[clamp(3.15rem,4.65vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white max-w-[330px] sm:max-w-[520px] lg:max-w-[580px] [text-wrap:balance] drop-shadow-[0_1px_10px_rgba(24,27,31,0.10)]"
            >
              <span className="block">
                <span className="text-white/60 font-medium">Dr.</span>{' '}
                <span className="text-white">Maxim</span>
              </span>
              <span className="block text-white">Bocharov</span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO}}
              className="mt-3 lg:mt-5 max-w-[270px] sm:max-w-[370px] lg:max-w-[390px] text-[13px] sm:text-[14.5px] lg:text-[15.5px] leading-[1.48] text-white/92 font-normal drop-shadow-[0_1px_5px_rgba(24,27,31,0.10)]"
            >
              Surgical dentistry and implantology where precision begins before the operation
            </motion.p>

            {/* Primary CTA (Desktop Only — Mobile CTA floats cleanly at bottom) */}
            <motion.div
              initial={{opacity: 0, y: 14, scale: 0.96}}
              animate={{opacity: 1, y: 0, scale: 1}}
              transition={{duration: 0.5, delay: 0.27, ease: EASE_OUT_EXPO}}
              className="hidden lg:block mt-8"
            >
              <motion.button
                type="button"
                whileHover={{scale: 1.03}}
                whileTap={{scale: 0.97}}
                onClick={() => onOpenBooking()}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#CAFA52] hover:bg-[#D5FF68] px-8 py-4 text-[14px] font-medium text-[#1A1D1B] shadow-[0_10px_24px_rgba(24,27,31,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Book a Consultation</span>
                <Plus className="h-4 w-4 text-[#1A1D1B]" />
              </motion.button>
            </motion.div>
          </div>

          {/* Stats Section — Stacked Left on Mobile alongside Portrait, Horizontal Row on Desktop */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO}}
            className="mt-7 sm:mt-8 lg:mt-2 mb-0 lg:mb-1 pt-1 flex flex-col items-start gap-4 sm:gap-5 lg:flex-row lg:items-center lg:gap-8 shrink-0 max-w-[44%] lg:max-w-none"
          >
            <div>
              <div className="text-[32px] sm:text-[36px] lg:text-[42px] font-medium leading-none tracking-[-0.02em] text-[#D2FC5E] tabular-nums drop-shadow-[0_1px_6px_rgba(24,27,31,0.10)]">
                20+
              </div>
              <div className="mt-1.5 text-[11.5px] sm:text-[12px] text-white/90 font-normal">
                years experience
              </div>
            </div>

            <div className="hidden lg:block h-10 w-px bg-white/30" aria-hidden="true" />

            <div>
              <div className="text-[32px] sm:text-[36px] lg:text-[42px] font-medium leading-none tracking-[-0.02em] text-[#D2FC5E] tabular-nums drop-shadow-[0_1px_6px_rgba(24,27,31,0.10)]">
                300+
              </div>
              <div className="mt-1.5 text-[11.5px] sm:text-[12px] text-white/90 font-normal">
                surgeries per year
              </div>
            </div>
          </motion.div>
        </div>

        {/* Portrait Stage — Anchored Flush to Bottom, Rising Into Top Bar on Desktop */}
        <div className="pointer-events-none lg:pointer-events-auto absolute right-[-11%] sm:right-2 md:right-6 bottom-0 w-[80%] sm:w-[58%] md:w-[50%] max-w-[375px] sm:max-w-[430px] lg:right-[1%] xl:right-[4%] lg:top-[-5%] lg:bottom-0 lg:w-[49%] lg:max-w-[690px] flex justify-end lg:justify-center items-end">
          {/* Dedicated relative wrapper pinning portrait and desktop floating badges cleanly */}
          <div className="relative w-full h-full flex items-end justify-end lg:justify-center">
            {/* Soft ambient studio rim highlight behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-[8%] -translate-x-1/2 h-[82%] w-[82%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(240,242,241,0.40)_46%,rgba(255,255,255,0)_74%)] blur-2xl"
            />

            {/* Doctor Portrait — Full-Scale Waist-Up Cutout with Soft Bottom Dissolve */}
            <motion.div
              initial={{opacity: 0, y: 20, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              transition={{duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO}}
              style={{y: portraitY, scale: portraitScale}}
              className="relative w-full aspect-[896/1200] lg:aspect-auto lg:h-full pointer-events-none select-none overflow-hidden"
            >
              <img
                src={DOCTOR_PORTRAIT_URL}
                alt="Dr. Maxim Bocharov — Oral and Maxillofacial Surgeon and Dental Implantologist"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_14px_34px_rgba(24,28,26,0.12)] [mask-image:linear-gradient(to_bottom,black_78%,rgba(0,0,0,0.68)_90%,transparent_100%)]"
              />
            </motion.div>

            {/* Animated Low-Opacity Studio Gradient Mist Along Bottom Edge of Portrait */}
            <motion.div
              aria-hidden="true"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: [0.42, 0.72, 0.42], y: [3, -4, 3]}}
              transition={{
                opacity: {duration: 6.5, repeat: Infinity, ease: 'easeInOut'},
                y: {duration: 6.5, repeat: Infinity, ease: 'easeInOut'},
              }}
              className="pointer-events-none absolute inset-x-[-8%] bottom-0 z-10 h-[24%] lg:h-[22%] bg-[linear-gradient(to_top,rgba(234,235,234,0.72)_0%,rgba(225,227,226,0.36)_46%,rgba(225,227,226,0)_100%)]"
            />
            <motion.div
              aria-hidden="true"
              animate={{opacity: [0.22, 0.46, 0.22], scale: [0.97, 1.04, 0.97]}}
              transition={{duration: 7.5, repeat: Infinity, ease: 'easeInOut'}}
              className="pointer-events-none absolute left-1/2 bottom-[-4%] z-10 h-[20%] w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.62)_0%,rgba(235,237,236,0.24)_52%,rgba(235,237,236,0)_80%)] blur-xl"
            />

            {/* Desktop Anchored Liquid Glass Badge 1 — Official Partner Straumann Implants */}
            <motion.button
              type="button"
              initial={{opacity: 0, x: 16, scale: 0.94}}
              animate={{opacity: 1, x: 0, scale: 1}}
              transition={{duration: 0.55, delay: 0.36, ease: EASE_OUT_EXPO}}
              style={{y: badgeOneY}}
              whileHover={{scale: 1.03, y: -2}}
              whileTap={{scale: 0.98}}
              onClick={() => onOpenModal('about')}
              className="hidden lg:flex absolute right-0 xl:right-2 top-[35%] z-20 items-center gap-3 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.34)_0%,rgba(202,205,204,0.28)_55%,rgba(128,132,131,0.20)_100%)] backdrop-blur-xl backdrop-saturate-150 border border-white/55 ring-1 ring-black/[0.05] p-2 pr-6 shadow-[inset_0_1.5px_3px_rgba(255,255,255,0.75),inset_0_-2px_5px_rgba(255,255,255,0.28),0_14px_32px_rgba(18,24,28,0.10)] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.44)_0%,rgba(214,217,216,0.34)_55%,rgba(128,132,131,0.22)_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-all duration-200 text-left cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.22)_100%)] border border-white/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_2px_8px_rgba(18,24,28,0.06)]">
                <StraumannLeafIcon className="h-5 w-5" />
              </span>
              <span className="whitespace-nowrap">
                <span className="block text-[11px] font-medium leading-[1.25] text-[#2A2D2C]">
                  Official Partner
                </span>
                <span className="block text-[12.5px] font-semibold leading-[1.25] text-[#181B1F]">
                  Straumann® Implants
                </span>
              </span>
            </motion.button>

            {/* Desktop Anchored Liquid Glass Badge 2 — Ambassador All-on-4 & All-on-6 */}
            <motion.button
              type="button"
              initial={{opacity: 0, x: -16, scale: 0.94}}
              animate={{opacity: 1, x: 0, scale: 1}}
              transition={{duration: 0.55, delay: 0.44, ease: EASE_OUT_EXPO}}
              style={{y: badgeTwoY}}
              whileHover={{scale: 1.03, y: -2}}
              whileTap={{scale: 0.98}}
              onClick={() => scrollToSection('technologies')}
              className="hidden lg:flex absolute -left-4 xl:-left-10 bottom-[18%] z-20 items-center gap-3 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.34)_0%,rgba(202,205,204,0.28)_55%,rgba(128,132,131,0.20)_100%)] backdrop-blur-xl backdrop-saturate-150 border border-white/55 ring-1 ring-black/[0.05] p-2 pr-6 shadow-[inset_0_1.5px_3px_rgba(255,255,255,0.75),inset_0_-2px_5px_rgba(255,255,255,0.28),0_14px_32px_rgba(18,24,28,0.10)] hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.44)_0%,rgba(214,217,216,0.34)_55%,rgba(128,132,131,0.22)_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181B1F] transition-all duration-200 text-left cursor-pointer"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.22)_100%)] border border-white/70 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_2px_8px_rgba(18,24,28,0.06)]">
                <ToothPearlIcon className="h-5 w-5" />
              </span>
              <span className="whitespace-nowrap">
                <span className="block text-[11px] font-medium leading-[1.25] text-[#2A2D2C]">
                  Ambassador
                </span>
                <span className="block text-[12.5px] font-semibold leading-[1.25] text-[#181B1F]">
                  All-on-4 &amp; All-on-6
                </span>
              </span>
            </motion.button>
          </div>
        </div>

        {/* Mobile High-Converting Bottom CTA Pill */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.36, ease: EASE_OUT_EXPO}}
          className="relative z-30 mt-auto pb-5 pt-2 flex justify-center lg:hidden"
        >
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="w-full max-w-[390px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#CAFA52] hover:bg-[#D5FF68] active:scale-[0.98] px-7 py-4 text-[15px] font-semibold text-[#181B1F] shadow-[0_14px_32px_rgba(180,240,60,0.34),0_4px_14px_rgba(24,27,31,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200 cursor-pointer"
          >
            <span>Book Appointment</span>
            <ArrowRight className="h-4 w-4 text-[#181B1F]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
