import React, {useRef, useState} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {ArrowLeft, ArrowRight, ArrowUpRight} from 'lucide-react';
import {SERVICES, ServiceItem} from '../data/clinicData';

interface ServicesCarouselProps {
  onSelectService: (service: ServiceItem) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ServicesCarousel: React.FC<ServicesCarouselProps> = ({onSelectService}) => {
  // Default to index 2 ("Tooth Extraction") in the center, matching the reference layout
  const [activeIndex, setActiveIndex] = useState(2);
  const sectionRef = useRef<HTMLElement>(null);

  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle parallax lift on the entire arc fan stage
  const stageY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const total = SERVICES.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Compute signed circular offset in range [-2, -1, 0, 1, 2]
  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full overflow-hidden bg-[#F4F5F4] pt-14 pb-12 md:pt-20 md:pb-16"
    >
      {/* Section Header — Staggered Fade & Slide */}
      <motion.div
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
        className="px-5 text-center max-w-2xl mx-auto"
      >
        <div className="inline-block rounded-full bg-[#E7E9E8] px-3.5 py-1 text-[11px] font-medium text-[#6B706D] mb-4">
          Services
        </div>
        <h2
          id="services-heading"
          className="text-[28px] md:text-[38px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1D201E] [text-wrap:balance]"
        >
          Conditions we treat
          <br />
          with surgical precision
        </h2>

        {/* Centered Lime Arrow Controls with tactile scale */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{scale: 1.07}}
            whileTap={{scale: 0.93}}
            onClick={handlePrev}
            aria-label="Previous surgical service"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D7F09B] hover:bg-[#BEEA57] text-[#2D332E] transition-colors duration-200 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{scale: 1.07}}
            whileTap={{scale: 0.93}}
            onClick={handleNext}
            aria-label="Next surgical service"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#BEEA57] hover:bg-[#b0e042] text-[#1D201E] transition-colors duration-200 cursor-pointer shadow-sm"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Curved Arc Fan Carousel — FLIP, Spring Arc Morph & Drag Gesture */}
      <motion.div
        style={{y: stageY}}
        drag="x"
        dragConstraints={{left: 0, right: 0}}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (info.offset.x < -45 || info.velocity.x < -300) {
            handleNext();
          } else if (info.offset.x > 45 || info.velocity.x > 300) {
            handlePrev();
          }
        }}
        className="relative mt-8 md:mt-10 h-[350px] sm:h-[380px] md:h-[410px] w-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      >
        {SERVICES.map((service, index) => {
          const offset = getOffset(index);
          const absOffset = Math.abs(offset);

          const targetX = offset * 305;
          const targetY = absOffset === 0 ? 0 : absOffset === 1 ? 34 : 112;
          const targetRotate = offset * 9.5;
          const targetScale = absOffset === 0 ? 1 : absOffset === 1 ? 0.96 : 0.9;
          const zIndex = 30 - absOffset * 10;
          const targetOpacity = absOffset > 2 ? 0 : 1;

          const isCenter = offset === 0;

          return (
            <motion.div
              key={service.id}
              layout
              initial={{
                opacity: 0,
                scale: 0.88,
                x: targetX,
                y: targetY + 40,
                rotate: targetRotate,
              }}
              whileInView={{
                opacity: targetOpacity,
                scale: targetScale,
                x: targetX,
                y: targetY,
                rotate: targetRotate,
              }}
              animate={{
                opacity: targetOpacity,
                scale: targetScale,
                x: targetX,
                y: targetY,
                rotate: targetRotate,
              }}
              whileHover={{
                scale: isCenter ? 1.025 : targetScale * 1.02,
                y: targetY - 6,
              }}
              viewport={{once: true, amount: 0.15}}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 26,
                mass: 0.85,
              }}
              onClick={() => {
                if (isCenter) {
                  onSelectService(service);
                } else {
                  setActiveIndex(index);
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isCenter) onSelectService(service);
                  else setActiveIndex(index);
                }
              }}
              style={{zIndex}}
              className="group absolute w-[258px] sm:w-[276px] md:w-[292px] h-[306px] sm:h-[322px] md:h-[336px] rounded-[26px] md:rounded-[28px] overflow-hidden cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.08)]"
            >
              {/* Morphing Active Card Halo Ring (FLIP shared layoutId) */}
              {isCenter && (
                <motion.div
                  layoutId="activeServiceHalo"
                  transition={{type: 'spring', stiffness: 320, damping: 28}}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 rounded-[26px] md:rounded-[28px] ring-2 ring-[#BEEA57]/80 ring-inset"
                />
              )}

              {/* Card Background Media with Smooth Scale/Zoom on Hover */}
              {service.image ? (
                <motion.img
                  src={service.image}
                  alt={`${service.title} — ${service.subtitle}`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  animate={{scale: isCenter ? 1.02 : 1}}
                  transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#C8CDCA] via-[#DFE3E0] to-[#BEEA57]/60 relative flex items-end justify-center p-6" />
              )}

              {/* Subtle top contrast gradient for title readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 via-black/10 to-transparent"
              />

              {/* Top Overlay Row: Morphing Frosted Caption Pill + Circular Action Arrow */}
              <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-start justify-between gap-2">
                <motion.div
                  layout
                  transition={{type: 'spring', stiffness: 300, damping: 26}}
                  className={`rounded-2xl backdrop-blur-md border px-3.5 py-2.5 max-w-[195px] transition-colors duration-300 ${
                    isCenter
                      ? 'bg-[#2C302D]/65 border-white/25'
                      : 'bg-[#3D403D]/50 border-white/15'
                  }`}
                >
                  <div className="text-[13px] font-medium leading-tight text-white">
                    {service.title}
                  </div>
                  <div className="mt-1 text-[10.5px] leading-snug text-white/75">
                    {service.subtitle}
                  </div>
                </motion.div>

                <motion.button
                  type="button"
                  whileHover={{scale: 1.1}}
                  whileTap={{scale: 0.92}}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service);
                  }}
                  aria-label={`Learn more about ${service.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1D201E] shadow-sm cursor-pointer"
                >
                  <motion.span
                    key={isCenter ? 'center' : 'side'}
                    initial={{rotate: -30, opacity: 0, scale: 0.7}}
                    animate={{rotate: 0, opacity: 1, scale: 1}}
                    transition={{duration: 0.25, ease: EASE_OUT_EXPO}}
                    className="flex items-center justify-center"
                  >
                    {isCenter ? (
                      <ArrowRight className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* FLIP Shared-Layout Progress Indicator */}
      <div className="mt-2 flex items-center justify-center gap-2">
        {SERVICES.map((service, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${service.title}`}
              className="relative h-2 flex items-center justify-center cursor-pointer px-0.5"
            >
              {active ? (
                <motion.span
                  layoutId="activeServiceIndicator"
                  transition={{type: 'spring', stiffness: 380, damping: 28}}
                  className="h-1.5 w-7 rounded-full bg-[#1D201E] block"
                />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D2D5D3] hover:bg-[#9EA3A0] transition-colors block" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
